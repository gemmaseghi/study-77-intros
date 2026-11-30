<template>
  <Experiment title="Maze instructions study">
    <Instructions />
    <ForcedChoice />
    <FinalExamples />
    <Confidence />
    <Questionnaire />
    <SubmitResultsScreen />
  </Experiment>
</template>
<script>
import Instructions from './Instructions.vue';
import ForcedChoice from './ForcedChoice.vue';
import FinalExamples from './FinalExamples.vue';
import Confidence from './Confidence.vue';
import Questionnaire from './Questionnaire.vue';
export default {
  name: 'App',
  components: { Instructions, ForcedChoice, FinalExamples, Confidence, Questionnaire }
};
</script>
<style>
.experiment { width: 1100px !important; max-width: 95vw !important; }
</style>
