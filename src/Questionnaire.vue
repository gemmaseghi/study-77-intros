<template>
  <Screen>
    <div class="questionnaire">
    <h2>{{ wording.title }}</h2>

    <div v-if="step === 1" class="question">
      <label for="rules-summary">{{ summaryPrompt }}</label>
      <textarea id="rules-summary" v-model="strategyExplanation" class="rules-summary"></textarea>
      <button :disabled="!strategyExplanation.trim() || savingPage" @click="advance(2)">Next</button>
    </div>

    <div v-if="step === 2" class="question dropdown-page">
      <p>{{ dropdownIntroduction }}</p>
      <ol class="rule-list">
        <li>
          <label for="rule-start">Start at the</label>
          <select id="rule-start" v-model="answers.start_color"><option disabled value="">Select…</option><option v-for="o in colourOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
          cell and <label for="rule-end">finish at the</label>
          <select id="rule-end" v-model="answers.end_color"><option disabled value="">Select…</option><option v-for="o in colourOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select> cell.
        </li>
        <li><label for="rule-movement">Which type of movement is not allowed?</label>
          <select id="rule-movement" v-model="answers.forbidden_moves"><option disabled value="">Select…</option><option v-for="o in movementOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        </li>
        <li><label for="rule-visits">How many times can you visit the same cell at most?</label>
          <select id="rule-visits" v-model="answers.visit_limit"><option disabled value="">Select…</option><option v-for="o in visitOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        </li>
        <li><label for="rule-cost">Each cell beyond the shortest path costs you:</label>
          <select id="rule-cost" v-model="answers.extra_cell_cost"><option disabled value="">Select…</option><option v-for="o in costOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select> points.
        </li>
        <li v-for="colour in singleColours" :key="colour">
          <label :for="'rule-single-' + colour">Point change from stepping on a cell coloured {{ colour }}:</label>
          <select :id="'rule-single-' + colour" v-model="answers['single_' + colour]"><option disabled value="">Select…</option><option v-for="o in pointOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        </li>
      </ol>
      <p class="combination-introduction">{{ combinationIntroduction }}</p>
      <ol class="rule-list" :start="5 + singleColours.length">
        <li v-for="pair in combinationQuestions" :key="pair.id">
          <label :for="'rule-' + pair.id">{{ pair.label }}</label>
          <select :id="'rule-' + pair.id" v-model="answers[pair.id]"><option disabled value="">Select…</option><option v-for="o in pointOptions" :key="o.value" :value="o.value">{{ o.label }}</option></select>
        </li>
      </ol>
      <p v-if="!dropdownsComplete" role="status">Please select an answer for every item. “I don’t know” is a valid answer.</p>
      <button :disabled="!dropdownsComplete || savingPage" @click="advance(3)">Next</button>
    </div>

    <div v-if="step === 3" class="question">
      <label for="condition-reflection">{{ conditionPrompt }}</label>
      <textarea id="condition-reflection" v-model="conditionReflection" class="final-response"></textarea>
      <button :disabled="!canSubmit || submitting" @click="submitQuestionnaire">{{ submitting ? "Saving…" : "Finish questionnaire" }}</button>
    </div>
    <p v-if="saveError" class="error" role="alert">{{ saveError }}</p>
    </div>
  </Screen>
</template>
<script>
import { content } from './content';
import { variant } from './variants';
import {
  questionnaireRevision, summaryPrompt, dropdownIntroduction, combinationIntroduction,
  singleColours, colourOptions, movementOptions, visitOptions, costOptions,
  pointOptions, combinationQuestions, conditionPrompts, combinationMeaning
} from './content/questionnaire';

export default {
  name: 'Questionnaire',
  data() {
    const answers = { start_color:'', end_color:'', forbidden_moves:'', visit_limit:'', extra_cell_cost:'' };
    singleColours.forEach(c => { answers['single_' + c] = ''; });
    combinationQuestions.forEach(q => { answers[q.id] = ''; });
    return {
      step: 1, wording: content.questionnaire, summaryPrompt, dropdownIntroduction,
      combinationIntroduction, singleColours, colourOptions, movementOptions, visitOptions,
      costOptions, pointOptions, combinationQuestions, conditionPrompt: conditionPrompts[variant.id],
      answers, strategyExplanation: '', conditionReflection: '',
      submitting: false,
      savingPage: false, saveError: ''
    };
  },
  computed: {
    timingPhase() { return 'questionnaire_' + this.step; },
    dropdownsComplete() {
      const valid = (value, options) => options.some(o => o.value === value);
      return valid(this.answers.start_color, colourOptions) && valid(this.answers.end_color, colourOptions)
        && valid(this.answers.forbidden_moves, movementOptions) && valid(this.answers.visit_limit, visitOptions)
        && valid(this.answers.extra_cell_cost, costOptions)
        && singleColours.every(c => valid(this.answers['single_' + c], pointOptions))
        && combinationQuestions.every(q => valid(this.answers[q.id], pointOptions));
    },
    canSubmit() {
      return !!this.strategyExplanation.trim() && this.dropdownsComplete && !!this.conditionReflection.trim();
    }
  },
  methods: {
    dropdownData() {
      const flat = {};
      Object.keys(this.answers).forEach(key => { flat['rule_' + key] = this.answers[key]; });
      return { ...flat, rule_responses: JSON.stringify(this.answers),
        combination_meaning: combinationMeaning, combination_questions: JSON.stringify(combinationQuestions),
        dropdown_introduction: dropdownIntroduction, combination_introduction: combinationIntroduction };
    },
    advance(next) {
      if (this.savingPage || next !== this.step + 1) return;
      let data;
      if (this.step === 1 && this.strategyExplanation.trim()) {
        data = { strategy_explanation: this.strategyExplanation.trim(), summary_prompt: summaryPrompt };
      } else if (this.step === 2 && this.dropdownsComplete) {
        data = this.dropdownData();
      } else return;
      this.savingPage = true; this.saveError = '';
      try {
        this.$magpie.addTrialData({ trial_type: 'questionnaire_page', row_type: 'questionnaire_page',
          questionnaire_revision: questionnaireRevision, questionnaire_page: this.step, ...data });
      } catch (error) { this.savingPage=false; this.saveError='Your response could not be saved. Please try again.'; return; }
      this.step = next;
      this.$nextTick(() => { this.savingPage = false; window.scrollTo(0,0); });
    },
    submitQuestionnaire() {
      if (this.step !== 3 || !this.canSubmit || this.submitting) return;
      this.submitting = true; this.saveError = '';
      try {
        this.$magpie.addTrialData({ trial_type: 'questionnaire', row_type: 'questionnaire_summary',
          questionnaire_revision: questionnaireRevision,
          strategy_explanation: this.strategyExplanation.trim(), summary_prompt: summaryPrompt,
          ...this.dropdownData(), condition_probe: this.conditionPrompt,
          condition_reflection: this.conditionReflection.trim(), condition_probe_after_dropdowns: true });
      } catch (error) { this.submitting=false; this.saveError='Your responses could not be saved. Please try again.'; return; }
      this.$magpie.nextScreen();
    }
  }
};
</script>
<style scoped>
.questionnaire { width: 950px; max-width: 100%; margin: auto; }
.question { margin-bottom: 25px; font-size: 18px; }
label { display: block; margin: 8px 0; }
textarea { width: 100%; box-sizing: border-box; min-height: 180px; padding: 15px; font: inherit; line-height: 1.6; resize: vertical; }
textarea.rules-summary { min-height: 350px; }
textarea.final-response { min-height: 220px; margin-bottom: 25px; }
button { margin-top: 20px; }
.rule-list { text-align: left; padding-left: 30px; }
.rule-list li { margin: 22px 0; line-height: 1.8; }
.rule-list label { display: inline; }
select { font: inherit; padding: 7px; max-width: 100%; margin: 4px 5px; background: white; color: #222; border: 1px solid #777; border-radius: 4px; }
.combination-introduction { text-align: left; margin-top: 32px; }
.error { color: #922923; }
</style>
