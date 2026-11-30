import questionnaire1a from "./1a/questionnaire";
import questionnaire1b from "./1b/questionnaire";
import questionnaire2a from "./2a/questionnaire";
import questionnaire2b from "./2b/questionnaire";
import questionnaire3 from "./3/questionnaire";
import instructions1a from "./1a/instructions";
import practice1a from "./1a/practice";
import examples1a from "./1a/examples";
import instructions1b from "./1b/instructions";
import practice1b from "./1b/practice";
import examples1b from "./1b/examples";
import instructions2a from "./2a/instructions";
import practice2a from "./2a/practice";
import examples2a from "./2a/examples";
import instructions2b from "./2b/instructions";
import practice2b from "./2b/practice";
import examples2b from "./2b/examples";
import instructions3 from "./3/instructions";
import practice3 from "./3/practice";
import examples3 from "./3/examples";
import { variant } from "../variants";
const conditions = {
  "1a": { instructions: instructions1a, practice: practice1a, examples: examples1a, questionnaire: questionnaire1a },
  "1b": { instructions: instructions1b, practice: practice1b, examples: examples1b, questionnaire: questionnaire1b },
  "2a": { instructions: instructions2a, practice: practice2a, examples: examples2a, questionnaire: questionnaire2a },
  "2b": { instructions: instructions2b, practice: practice2b, examples: examples2b, questionnaire: questionnaire2b },
  "3": { instructions: instructions3, practice: practice3, examples: examples3, questionnaire: questionnaire3 }
};
export const content = conditions[variant.id];
if (content.examples.length !== 2) throw new Error("Each version must contain exactly two examples.");
if (!content.instructions.length || !content.practice.length) throw new Error("Instructions and practice cannot be empty.");
