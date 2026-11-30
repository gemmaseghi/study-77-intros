// Five instruction conditions. There are no safe or critical game trials.
export const variants = Object.freeze(['1a', '1b', '2a', '2b', '3'].map(id =>
  Object.freeze({ id, label: 'Experiment ' + id })
));
const params = new URLSearchParams(window.location.search);
export const variant = variants.find(v => v.id === (params.get('version') || '1a'));
if (!variant) throw new Error('Unknown version. Use version=1a, 1b, 2a, 2b or 3.');
export const preview = params.get('preview') === '1';
export const mode = preview ? 'debug' : params.get('mode') === 'directLink' ? 'directLink' : 'prolific';
export const metadata = {
  study_id: 'maze_instruction_representations',
  experiment_version: variant.id,
  instruction_condition: variant.id,
  safe_trial_count: 0,
  example_count: 2,
  slider_position: 'after_examples_before_questionnaire',
  practice_feedback_enabled: true,
  example_feedback_enabled: false,
  preview_mode: preview,
  collection_mode: mode,
  // CHANGE this identifier whenever you change study materials.
  content_revision: 'starter-materials-2026-11-30',
  code_revision: process.env.VUE_APP_BUILD_SHA || 'five-instruction-versions-images-2026-11-30',
  logging_schema: 'instruction-pilot-1',
  session_key: window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2)
};
