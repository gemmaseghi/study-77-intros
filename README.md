# Maze instruction study — five editable versions

This is a standalone starter adapted from your uploaded seven-version project.
The five IDs are `1a`, `1b`, `2a`, `2b`, and `3`.

**All five initially contain the same starter instruction content. They are not
five completed experimental manipulations. Edit the condition materials below.**

Every version runs this sequence:

1. Choose Alice or Marie and read the instructions.
2. Complete the practice rounds (the existing two choices, WITH feedback).
3. Select a path and write an explanation for each of TWO examples (NO feedback).
4. Answer ONE confidence slider about understanding the game's rules.
5. Complete the current questionnaire.
6. Submit results (or inspect/download debug results in preview).

There are no safe trials, full game trials, help buttons, opponent path reviews,
or repeated sliders. The questionnaire's existing opponent question is retained
at your request and can be rewritten in its content file.

## Where to edit

| Material | File |
|---|---|
| Instructions for 1a | `src/content/1a/instructions.js` |
| Instructions for 1b | `src/content/1b/instructions.js` |
| Instructions for 2a | `src/content/2a/instructions.js` |
| Instructions for 2b | `src/content/2b/instructions.js` |
| Instructions for 3 | `src/content/3/instructions.js` |
| Practice shared by 1a and 1b | `src/content/1a/practice.js` |
| Examples shared by 1a and 1b | `src/content/1a/examples.js` |
| Practice for another condition | `src/content/2a/practice.js`, etc. |
| Examples for another condition | `src/content/2a/examples.js`, etc. |
| Shared questionnaire wording | `src/content/questionnaire.js` |
| Condition-specific questionnaire overrides | `src/content/2a/questionnaire.js`, etc. |
| Shared confidence question/labels/default | `src/content/confidence.js` |
| Shared instructor-choice introduction/layout | `src/InstructionsWithBack.vue` |
| Questionnaire branching/fields/layout | `src/Questionnaire.vue` |
| Screen sequence | `src/App.vue` |
| Version selection and data revision labels | `src/variants.js` |
| Researcher links page | `public/versions.html` |
| Server destination and recruitment settings | `src/magpie.config.js` |

### Sharing between 1a and 1b

The files `1b/practice.js`, `1b/examples.js` and `1b/questionnaire.js` import the
corresponding 1a material. Changing the 1a material changes both versions.
Instructions are independent copies: changing 1a instructions does not change 1b.
The 2a, 2b and 3 practice/example files are independent copies.

The shared questionnaire wording applies to all conditions. An individual
condition's questionnaire file can override a field:

```js
import shared from '../questionnaire';
export default {
  ...shared,
  suspicion: 'Your replacement question here?'
};
```

Keep field names stable if you want consistent columns across conditions.
Questionnaire branching is preserved: rules summary, peculiar yes/no (explanation
only for yes), suspicion yes/no (explanation either way), demographics/preferences,
then perceived purpose and optional feedback. Age input and validation now both
accept the existing validation range of 1–120.

### Edit instructions

Each instruction file exports an array of pages with `id`, `title`, and HTML
`text` inside backticks. Add `<p>...</p>` for paragraphs and `<strong>...</strong>`
for emphasis. Add/remove/reorder pages in that array. Images go in `public/` and
are referred to without `public/`, e.g. `instructions/my_picture.png`.
File names are case-sensitive on GitHub Pages.

The welcome wording has been shortened to describe this study instead of
promising a full competitive game. The existing scoring/movement explanations
and instructor selection are retained. The practice introduction now announces
the two explanation examples directly afterwards.

### Edit practice

Each practice item specifies the correct and incorrect images, A/B correct
option, scores and feedback messages. Change all of those consistently. You can
add or remove practice items; the component uses the array length. If you change
the number or feedback, also update the instruction page describing practice.

Practice feedback is intentionally preserved. The later two example responses
are recorded without correctness or score feedback.

### Edit examples

Each example has a unique `id`, a rectangular `maze` array, `start`, `end`, and
`min_cells`. Coordinates are `[row, column]`, beginning at zero. Supported colours:
`white`, `green`, `yellow`, `blue`, `purple`, `orange`, `red`.

`min_cells` counts ALL cells on the shortest path, including start and end. The
current examples use 6 and 4 respectively (4 and 2 intermediate cells). Keep it
consistent with the grid. Movement remains orthogonal with no revisits; adding
diagonal movement or a different task mechanic requires changing FinalExamples.vue
and the instructions, not only the grid data.

### Use a clickable picture for an example

Put a tightly cropped image of the grid in `public/examples/`. Then set the
example's `image` property, e.g. `image: 'examples/my_maze.png'`. You can also use
an HTTPS image URL if its server permits cross-origin canvas access (CORS).
Local project images are the simplest option. An empty image field uses the
original drawn grid instead.

The picture must show a uniform grid filling the image, without captions or
outer margins. Transparent clickable cells are positioned over it. Keep `maze`,
`start` and `end` consistent with the picture: the cell map controls selection,
labels and colour logs; it is not inferred automatically from the image. The
image is fitted to the grid's row/column proportions. Movement rules are unchanged.

The saved `selected_path` contains the ordered clicked coordinates; `path_png`
contains the supplied picture with the selected dots; `example_image` records
its path/URL. Loading time is separate from path-selection time. A failed image
load blocks selection. If a remote image disallows CORS, put it in public/examples.

Keep exactly TWO examples per condition. You can optionally add `prompt` and
`explanationPrompt` to each example to replace its text. Resets and revisions are
logged. Returning from the explanation to the path preserves the draft; resetting
the path clears it. The final selected path is saved as coordinates, colours and
a PNG data URL, together with the explanation. No score is calculated or shown
for these responses: scoring can differ across the instruction conditions, and
raw paths/grids support later analysis without an assumed scoring rule.

## Run locally

Use Node 20 (matching the original project's supported versions) and npm.
In the folder containing package.json:

```powershell
npm ci
npm run serve
```

Open the address printed by the development server, followed by `/versions.html`.
Preview examples, if the server uses port 8080:

- `http://localhost:8080/?version=1a&preview=1`
- `http://localhost:8080/?version=1b&preview=1`
- `http://localhost:8080/?version=2a&preview=1`
- `http://localhost:8080/?version=2b&preview=1`
- `http://localhost:8080/?version=3&preview=1`

Do not double-click index.html or versions.html on disk to run the experiment.
Unknown version IDs are rejected; old numeric links 1–7 are not valid here.
A bare link defaults to 1a and preserves Prolific mode, as in your original setup.
Use the explicit Preview/Participant links while testing.

## Publish from docs, without GitHub Actions

The ZIP includes a freshly built `docs/` folder. No Actions workflow is included.
Keep your previous study in its existing repo; put this starter in a separate
repository if you want the previous experiment links to remain available.

After editing content:

```powershell
npm run check
npm run build:docs
```

`build:docs` builds into dist, then replaces docs with the complete successful
build. It is the automated equivalent of your usual delete-docs-and-copy-dist
workflow. You can instead run `npm run build` and copy all of dist into docs
manually. Never mix index.html from one build with JS/CSS from another.

Commit/push the source and docs files. In GitHub Settings → Pages, select
Deploy from a branch, your branch (e.g. main), and `/docs`. Relative asset URLs
in vue.config.js work under a new repository name without another path edit.

Your comparison page will be:
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/versions.html`

Send friends the Participant links, for example:
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?version=1a&mode=directLink`

Assign participants to the versions yourself or through recruitment software.
This starter does not randomise version assignment.

## Server and data

The uploaded magpie.config.js server connection is preserved, including its
experiment ID, contact information and Prolific completion URL. In this archive,
the experiment ID is **76**. A new GitHub repository does not create a new server
experiment. Change magpie.config.js if you want a separate server destination or
completion URL; the project does not provision one automatically.

Preview mode uses `debug` and disables the socket URL. Participant links use
`directLink`. No live submission was sent while preparing this starter.

Every logged row includes study_id, experiment_version/instruction_condition,
content_revision, code_revision, session_key, mode and preview status. **Update
content_revision in variants.js when you change the study materials.**

Additional data:
- Practice choices, correctness and feedback.
- Each example's path, colour counts, PNG, explanation and grid definition.
- Cell selection, reset and explanation-return events.
- One confidence response, touched/default status and slider-only RT.
- Current questionnaire fields and the questionnaire wording used.
- Phase durations and visible-tab durations for instruction pages, practice
  choice/feedback, example path/explanation, slider and questionnaire pages.

Timings use browser performance.now() after a Vue DOM update. They are browser
phase durations, not calibrated physical display-onset measurements. Image
loading is separated from practice choice time. Example path and explanation
phases may repeat after edits; sum the relevant phase rows if you need total time.

## Checks performed and limits

`npm run check` exercises all five configurations with mocked screen transitions
and canvas output: practice, two examples, resets, single confidence response,
questionnaire branches, condition metadata and timing. It also checks intentional
sharing between 1a/1b and absence of game trials. Production build completed.

The inherited dependency stack emits build warnings (including CSS export
warnings and optional audio/eye-tracking dependencies). No audio or eye tracking
is used. The build environment needed a workspace-only OS network-interface
workaround, which is not included in the project. A working browser binary was
unavailable here, so visual browser testing and live server submission were not
performed. Before collecting data, open every Preview link, inspect the content,
then make an identifiable test submission through a Participant link and inspect
the exported data.
