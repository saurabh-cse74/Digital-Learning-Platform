# Aetherius

[Digital Learning Platform](https://github.com/saurabh-cse74/Digital-Learning-Platform) is a React learning library for CBSE Classes 1–10 with a same-origin Express API and optional MongoDB persistence.

**[Open the live Aetherius learning platform](https://aetherius-production.up.railway.app/)**

## Development

Use Node.js 24. Open the folder containing package.json in your editor and run:

```sh
npm ci
npm start
```

Open the printed address. The server chooses a free port on this device. Set PORT and HOST in your environment for a different network binding. Use Ctrl+C to stop. The production build is created by npm run build. The frontend calls relative /api paths.

## Study tools

Choose a CBSE class. Open Revision to practice up to five distinct questions from all subjects, your bookmarks or a single subject. Answer explanations and retries are available in the same round. Revision scores are temporary. Only regular lesson quizzes update lesson progress. Assistant results link to the matching lesson.

## Chapter quizzes

Open Chapter quizzes or expand an entry in Chapter index and choose Start quiz. Every CBSE class, subject and indexed chapter or topic has a separate 50-question round. The existing five-question Revision mode is separate.

- All 50 questions have four options. Each of the 30 MCQs uses radio buttons for one answer. Each of the 20 MSQs uses checkboxes for two answers, one per numbered task. Choose a different radio button or uncheck a box to change your selection. Check answer, navigation within the quiz and refresh submit only complete answers. A single MSQ selection stays editable and ungraded.
- Use Previous, Next or the numbered buttons to move freely. Green means attempted, including a selection in progress. Red means unattempted. Correctness is reported separately. Submitted answers stay locked until restart.
- 162 entries use automatically marked practice problems, covering mathematics and selected science topics. The questions use variations on worked problem types.
- The other 1,851 entries share study-skills questions that ask students to match reading tasks with checklists. These assess study strategies. Use your own notes for chapter-specific facts.
- To make a multiple-choice recall quiz for any chapter, paste your own notes with at least 50 different key words in complete sentences. Check the resulting questions against your original notes. The exact missing word is the answer. This checks recall, and another word might also fit.
- Scores use the number graded as the accuracy denominator. The ring shows correct, review and unanswered counts out of 50. A reload keeps numbered attempts and changes the current unanswered question when another is available. The last unanswered question stays in place when no alternative remains.
- Use Download PDF after at least one answer for the score graph, response history and explanations or checklists. Reports are generated locally as image-based PDF pages. Notes quizzes and progress are stored in this browser tab's session storage. Clear private information before sharing a device or a report.

Run node check-quiz.mjs with APP_URL and CHROME set as described below. Set REPORT to a local PDF path to keep the test download.

## Offline copy

Run npm run offline to generate dist/Aetherius-Study.html. Open it in a JavaScript-enabled browser. Assets and lessons are embedded. Linked external resources still require an internet connection. Browser storage may be unavailable in restricted file viewers.

## Server settings

Without credentials the app uses browser storage and library search. For MongoDB copy .env.example to .env, set MONGODB_URI to a database-specific URI and restart. The running release serves its bundled curriculum and refreshes each MongoDB catalog on first access. Keep custom curriculum edits in the source files. Student records use a separate collection. Existing browser records stay separate. Keep credentials out of Git.

## Study assistant

Type any study question into All topics. This searches the current class, checks lesson and chapter titles in other CBSE classes and sends a topic query to Wikipedia for linked excerpts. Search Google opens the full question in a new tab only when clicked. Choose the class-only option to skip external reference searches. Never enter personal information. To enable generated answers for broader study questions, set OPENAI_API_KEY in the server environment and restart. OPENAI_MODEL defaults to gpt-4.1-mini. Each question is independent. The server sends the question, class, board and matching public catalog excerpts to the Responses API with storage disabled. Notes and profile fields stay out of the prompt. If the provider fails, the answer is labelled as library search. Review generated answers before using them in class.

## Curriculum and content

Aetherius offers CBSE Classes 1–10. New visitors start in Class 1. The site remembers the last valid selection and maps older selections to a supported class. Student notes and progress stay with their original library. Removed course snapshots are cleared from MongoDB separately from learner records.

- [NCERT textbooks](https://ncert.nic.in/textbook.php)
- [CBSE curriculum](https://cbseacademic.nic.in/curriculum_2027.html)
- [CBSE skill education](https://cbseacademic.nic.in/skill-education-curriculum.html)

## Verification

Run npm test for catalog checks. For database tests use a disposable deployment with MongoDB and set TEST_API to the deployed origin followed by /api. For browser tests set APP_URL to the origin, CHROME to a Chromium binary and run node check.mjs with library-only search. These tests create test records.

## Before classroom use

Records belong to one browser profile. Students on a shared device can see each other’s work. Use only demonstration data until authentication, retention controls and school privacy reviews are complete. Keep the AI key disabled until usage controls are configured.

## Class 1–10 chapter finder

Choose a CBSE class, then open Chapter index from the menu or a subject. Search by title or book. Expand an entry to save a note, mark it reviewed, ask a question or run a Google search restricted to NCERT or CBSE. The index and progress work offline in a browser with local storage enabled. External links require internet. Wikipedia and Google require internet access.

The 232 class and subject combinations contain 2,013 entries. These include 919 NCERT chapter or unit entries, 478 CBSE topic summaries and 616 suggested study topics. Some chapters group several readings. Suggested outlines cover subjects where a matching book index has yet to be verified. Check the edition and order against your school’s prescribed books. The site links to textbook material and includes original practice questions.

Run node check-index.mjs with the browser settings above for the mobile tests. Run node export-index.mjs to export the CBSE index to CSV.
