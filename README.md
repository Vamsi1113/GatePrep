# GatePrep · Pulse

[Open the GATE ECE study dashboard](https://vamsi1113.github.io/GatePrep/)

A static study site for GATE Electronics and Communication Engineering. No backend or build step is required. GitHub Pages serves the root of the main branch.

## Study materials

- Seven official EC papers from 2020 through 2026, with 65 questions per paper. The EC master paper appears once per year in the archives. Session numbers identify time slots. In 2020 and 2021, the 10 GA questions precede EC questions 1–55.
- 24 original full-length mocks, 10 subject tests and 300 topic tests using parameterized questions. Concepts and question formats recur across sets. These tests have no official difficulty calibration.
- A searchable 2027 syllabus index with 125 study areas grouped into 30 topics. Each area has a practice question and links to related past questions where available. The grouping and primary tags are editorial. A match does not mean every subtopic in a group appeared on the exam.
- Revision notes, interactive labs, a scientific calculator and performance history.

## Data and scoring

Progress is stored in the current browser on this site. Changing browser, device or hosting domain starts a separate study history. The timer continues while away. Solutions appear after submission. This is a self-study app and its client-side keys are accessible in source files.

Wrong single-choice responses deduct one third of the question value. Multiple-select questions require an exact accepted set. Official numerical intervals include both endpoints. Marks-to-all items receive credit even when skipped.

## Sources and credits

- [IIT Madras 2027 syllabus](https://gate2027.iitm.ac.in/exam_papers_and_syllabus) and [tentative exam schedule](https://gate2027.iitm.ac.in/examination_schedule)
- [IIT Madras archive](https://gate2027.iitm.ac.in/download), [IIT Guwahati archive](https://gate2026.iitg.ac.in/download.html) and [2026 master papers and keys](https://gate2026.iitg.ac.in/QPs-answer-keys.html)

The original question papers, diagrams and keys belong to their respective rights holders. Each question links to its source in review. The explanations, study area tags and practice sets are independent and may contain mistakes. Use the organizing institute’s final keys for authoritative scoring. This site is unaffiliated with GATE or any organizing institute. The font licenses are included in DMSans.txt and SpaceGrotesk.txt.

## Maintenance

Run `node checks.cjs` to verify the data, answer ranges, paper structure and links between questions and syllabus areas. Keep question IDs stable when updating content so saved attempts still resolve. All asset paths are relative for hosting below /GatePrep/.
