<template>
  <Screen>
    <div class="confidence">
      <h2><label for="understanding-confidence">{{ question.prompt }}</label></h2>
      <input id="understanding-confidence" v-model.number="confidence" type="range"
        min="0" max="100" step="1" :aria-valuetext="confidence + ' out of 100'"
        @input="touched = true" />
      <div class="ticks" aria-hidden="true"><span v-for="n in [0,25,50,75,100]" :key="n">{{ n }}</span></div>
      <div class="endpoints"><span>{{ question.minimumLabel }}</span><span>{{ question.maximumLabel }}</span></div>
      <p>Selected value: <strong>{{ confidence }}</strong></p>
      <p>You can keep this value or adjust it before continuing.</p>
      <p v-if="saveError" role="alert">{{ saveError }}</p>
      <button :disabled="saving" @click="submit">Next</button>
    </div>
  </Screen>
</template>
<script>
import question from './content/confidence';
export default {
  name: 'Confidence',
  data() { return { question, confidence: question.initialValue, touched: false, saving: false, saveError: '', confidenceStarted: null }; },
  computed: { timingPhase() { return 'awareness_slider'; } },
  methods: {
    submit() {
      if (this.saving || this.confidenceStarted === null) return;
      this.saving = true;
      try {
        this.$magpie.addTrialData({ trial_type: 'confidence_response', row_type: 'confidence',
          confidence: this.confidence, slider_touched: this.touched, slider_initial_value: question.initialValue,
          confidence_prompt: question.prompt, confidence_rt_ms: performance.now() - this.confidenceStarted });
      } catch (error) { this.saving = false; this.saveError = 'Your response could not be saved. Please try again.'; return; }
      this.$magpie.nextScreen();
    }
  }
};
</script>
<style scoped>
.confidence { max-width: 800px; margin: auto; padding: 24px; }
input { width: 100%; margin: 30px 0 10px; }
.ticks, .endpoints { display: flex; justify-content: space-between; gap: 20px; }
.endpoints { margin-top: 15px; }
.endpoints span:last-child { text-align: right; }
</style>
