# Aetherius

[Digital Learning Platform](https://github.com/saurabh-cse74/Digital-Learning-Platform) is a React learning library with a same-origin Express API and optional MongoDB persistence.

**[Open the live Aetherius learning platform](https://aetherius-production.up.railway.app/)**

## Development

Use Node.js 24. Open the folder containing package.json in your editor and run:

```sh
npm ci
npm start
```

Open the printed address. The server chooses a free port on this device. Set PORT and HOST in your environment for a different network binding. Use Ctrl+C to stop. The production build is created by npm run build. The frontend calls relative /api paths.

## Study tools

Choose a board and class. Open Revision to practice up to five distinct questions from all subjects, your bookmarks or a single subject. Answer explanations and retries are available in the same round. Revision scores are temporary. Only regular lesson quizzes update lesson progress. Assistant results link to the matching lesson.

## Offline copy

Run npm run offline to generate dist/Aetherius-Study.html. Open it in a JavaScript-enabled browser. Assets and lessons are embedded. Linked external resources still require an internet connection. Browser storage may be unavailable in restricted file viewers.

## Server settings

Without credentials the app uses browser storage and library search. For MongoDB copy .env.example to .env, set MONGODB_URI to a database-specific URI and restart. The running release serves its bundled curriculum and refreshes each MongoDB catalog on first access. Keep custom curriculum edits in the source files. Student records use a separate collection. Existing browser records stay separate. Keep credentials out of Git.

## Study assistant

The assistant searches the selected catalog by default. To enable generated answers for broader study questions, set OPENAI_API_KEY in the server environment and restart. OPENAI_MODEL defaults to gpt-4.1-mini. Each question is independent. The server sends the question, class, board and matching public catalog excerpts to the Responses API with storage disabled. Notes and profile fields stay out of the prompt. If the provider fails, the answer is labelled as library search. The assistant does not search the live web. Review generated answers before using them in class.

## Curriculum and content

The 24 catalogs contain 464 subject entries in total. Each has at least one activity. The 490 quiz items count repeated examples across classes and boards. Some topics share English-language exercises, particularly languages and electives. Starter activities are examples, not complete textbooks, translations or a verified full syllabus. The board labels identify the catalog, not official endorsements. Classes 11 and 12 show Mathematics, Biology and Humanities. Economics is grouped under Humanities. The catalog is a study selection, not a subject eligibility guide. Schools may offer different options.

Reference directories used for subject discovery and links include [CBSE 2026–27](https://cbseacademic.nic.in/curriculum_2027.html), [CBSE skill education](https://cbseacademic.nic.in/skill-education-curriculum.html), [NCERT textbooks](https://ncert.nic.in/textbook.php), [ICSE](https://cisce.org/icse-regulations-and-syllabuses-2027/) and [ISC regulations](https://cisce.org/wp-content/uploads/2025/02/1.-ISC-Regulations.pdf). The catalog links out to board resources. External URLs can change and have not all been checked. Verify each edition and subject before rollout.

- server/catalog.mjs defines board and grade selections and core exercises.
- server/cbse.json maps subject names to public syllabus links.
- server/courses.mjs and server/practice.mjs contain lesson and quiz content.
- server/index.mjs provides the Express API and MongoDB schemas.
- src/main.jsx and src/style.css implement the user interface. Public artwork is included locally.

## Verification

Run npm test for catalog checks. For database tests use a disposable deployment with MongoDB and set TEST_API to the deployed origin followed by /api. For browser tests set APP_URL to the origin, CHROME to a Chromium binary and run node check.mjs with library-only search. These tests create test records.

## Before classroom use

Records belong to one browser profile. Students on a shared device can see each other’s work. Use only demonstration data until authentication, retention controls and school privacy reviews are complete. Keep the AI key disabled until usage controls are configured.

## Class 1–12 chapter finder

Choose a board and a class, then open Chapter index from the menu or a subject. Search by title or book. Expand an entry to save a note, mark it reviewed, ask a question or run a Google search restricted to NCERT or CBSE. The index and progress work offline in a browser with local storage enabled. External links require internet. The assistant provides local search unless the server has an AI key.

The subject index covers 464 class and subject combinations with 3,868 entries. The 268 CBSE class and subject combinations in server/chapters.json contain three kinds of material.

- NCERT contains 1,185 chapter or unit entries from 118 books and parts. Some entries group several readings. Titles were compiled with the help of [Philoid](https://philoid.com/ncert/) and [Tiwari Academy](https://www.tiwariacademy.com/ncert-solutions/). The book links go to NCERT and the index links identify the reference used. No textbook pages are bundled.
- CBSE topics contains 605 entries summarising curriculum topics, options and lesson ranges. These numbers may follow the index order rather than official chapter numbers.
- Study outline contains 616 suggestions across 107 subjects by class without a verified matching index. Use the school textbook to confirm the sequence. The collection is incomplete for some languages, skills and other electives.

The other 196 combinations use server/cisce.mjs with 1,462 entries. These include original study paths, language exercises and ICSE reading options. References include [primary](https://cisce.org/wp-content/uploads/2022/10/PrimaryCurriculum.pdf), [upper primary](https://www.cisce.org/wp-content/uploads/2022/10/UpperPrimary.pdf), [2027 reading list](https://www.cisce.org/wp-content/uploads/2025/02/34.-Appendix-I-List-of-Prescribed-Books.pdf) and [2028 reading list](https://cisce.org/wp-content/uploads/2026/04/ICSE-2028-Appendix-I-List-of-Prescribed-Textbooks.pdf). School sequences and elective choices differ. CISCE course outlines are suggested plans. Verify them against the current syllabus.

The Chapter index includes a study task for each topic or an original question with a solution. The 193 worked checks in src/practiceCards.js cover CBSE maths and senior biology in chapter order. Review these mappings whenever the books change.

The senior selection includes Mathematics, Biology and Humanities only. CISCE libraries remain separate. Verify titles against your own edition, particularly Class 9 and Class 8 Social Science Part II. Book availability and numbering can change. Each review key includes the subject, book position and topic position within a class and board. Migrate stored review keys before reordering existing rows.

Run node check-index.mjs with the browser settings above for the mobile index tests. Run node export-index.mjs to regenerate the spreadsheet-compatible CSV.
