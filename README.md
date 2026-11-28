<p align="center">
  <img src="assets/logo.svg" width="96" height="96" alt="Rokhsa logo">
</p>

<h1 align="center">Rokhsa | رخصة</h1>

<p align="center"><b>Practice for the Egyptian driving theory test.</b><br>
Road signs, traffic rules, quiz modes and a mistake review that brings back what you got wrong.<br>
تدريب على الاختبار النظري لرخصة القيادة في مصر: علامات المرور وقواعد الطريق وأسئلة ومراجعة للأخطاء.</p>

<p align="center">
  <a href="https://yousefkhames.github.io/rokhsa/"><b>Open the live demo</b></a> ·
  <a href="https://github.com/yousefkhames/rokhsa">Source</a> · MIT
</p>

> **Practice only. This is not the official exam.** Rokhsa is an independent project. It is not made by, or connected to, the Egyptian Ministry of Interior or the Traffic Department. The real exam's questions and format may differ from anything here.
> رخصة أداة تدريب مستقلة وليست الامتحان الرسمي.

<p align="center">
  <img src="docs/screenshots/home-en.png" width="230" alt="Home screen with readiness gauge">
  <img src="docs/screenshots/quiz-sign-en.png" width="230" alt="Sign question with instant feedback">
  <img src="docs/screenshots/home-ar.png" width="230" alt="Arabic right-to-left home screen">
</p>

## Screenshots

Captured from the live site (https://yousefkhames.github.io/rokhsa/).

<p>
  <img src="docs/screenshots/live-desktop.png" alt="rokhsa desktop view" width="640">
  <img src="docs/screenshots/live-mobile.png" alt="rokhsa mobile view" width="200">
</p>

## Why

Learning the theory part usually means flipping through PDFs of signs and a dry rulebook. Rokhsa turns the same material into short quizzes. Every wrong answer goes back into a review box and returns at a sensible time, so the things you keep missing are the things you see most.

## What you can do

- **Learn the signs.** 51 road signs in five families (priority, prohibition, mandatory, warning, information) with search, filters and a plain-language meaning for each. All artwork is original SVG.
- **Read the rules sheet.** Speed limits, signal colours, key rules and the numbers worth memorising, each tied to an article number.
- **Smart practice.** Ten questions picked from your mistakes first, then what is due for review, then new questions.
- **Exam simulation.** Ten questions spread across topics, a ten minute countdown, no feedback until the end, pass line at 80%. This is Rokhsa's own practice format, not the official one.
- **Topic practice** for nine topics: signs, traffic lights, speed, priority and junctions, overtaking, lines and lanes, stopping and parking, safety and conduct, the vehicle.
- **Sign drill.** Name the sign, or pick the sign that matches a meaning.
- **Mistake review and starred questions.** Re-run only what you got wrong, or what you flagged.
- **Progress.** Readiness gauge, accuracy by topic, a 14 day activity chart, daily goal and streak.
- **Arabic and English**, full right-to-left layout, light and dark themes, three text sizes, keyboard answers (1 to 4 or A to D), works offline after the first visit.
- **Your data stays yours.** Export and import your progress as a JSON file.

<p align="center">
  <img src="docs/screenshots/learn-signs-en.png" width="230" alt="Sign library">
  <img src="docs/screenshots/learn-rules-en.png" width="230" alt="Rules sheet">
  <img src="docs/screenshots/progress-en.png" width="230" alt="Progress screen">
</p>

All 51 signs in the library (desktop layout):

<p align="center"><img src="docs/screenshots/learn-signs-all-en.png" width="520" alt="All 51 road signs in the sign library"></p>

## How the review works

Each question lives in a small Leitner box system (boxes 1 to 5). A correct answer moves it up and delays its next appearance (1, 3, 7, then 14 days). A wrong answer sends it back to box 1 and lists it under Mistakes until you answer it correctly. A question counts as mastered from box 4 up, and the readiness gauge is the average share of mastered questions across the nine topics. It measures how well you know this question bank. It does not predict the real exam.

## Where the content comes from

The 95 written questions are based on the text of the **Executive Regulations of the Traffic Law no. 66/1973** (Interior Minister decree 1613/2008, with later amendments), for example article 4 (seat belts, phone), 49 (speeds), 56 (priority), 64 to 66 (stopping and parking), 123 (traffic lights) and 145 to 152 (vehicle equipment). Each question stores its article number, and the app shows it with the explanation. The sign families follow the international convention that article 121 points to.

I read the regulation as published by a law library website (<https://alhasswalawfirm.com/law-library/decree-1613-2008>), not directly from a government site, so check anything important with the Traffic Department.

## Honest limits

- It is a practice tool, not the official exam, and it cannot promise you will pass.
- Questions are our own wording of the regulation. The actual exam questions are not used or known.
- Speed limits are the general table from article 49. Some roads have their own posted limits or later amendments, and the sign on the road always wins.
- Fines, licence fees, medical checks and application steps are not covered.
- Sign drawings are original and in the international style. Real signs on Egyptian roads can differ in small details.
- All data is stored in your browser's localStorage. There is no account and no server, so clearing browser data or switching device loses progress unless you export it.
- GitHub Pages is only a demo host for this static site.

## Tech

Plain HTML, CSS and JavaScript. No framework, no build step, no network calls, no tracking, no fonts to download.

```
index.html          app shell
css/style.css       design (logical properties for RTL, light/dark, three sizes)
js/signs.js         51 original SVG signs with bilingual meanings
js/questions.js     95 written questions with article references
js/core.js          pure logic: question building, Leitner boxes, picking, scoring, storage
js/app.js           UI and screens
sw.js               offline cache
tests/              unit tests and a real browser click-through
```

## Run it

```bash
python3 -m http.server 8765    # or any static server
# open http://127.0.0.1:8765/
```

## Tests

```bash
npm test          # 16 unit tests: data integrity, shuffling, spaced review, picking, scoring, storage, import/export
npm run e2e       # real Chrome click-through over the DevTools protocol (needs Chrome and Node 22+)
```

The click-through opens the app in headless Chrome and does what a person would: switches language, runs a practice round, creates mistakes and reviews them, runs the timed exam, searches and opens signs, stars a question, changes theme and goal, reloads, and checks that progress survived and that nothing overflows at 360px and desktop widths.

Screenshots are retaken from the live site with `node tests/screenshots.mjs <url> docs/screenshots` and `node tests/signs-shot.mjs <url> docs/screenshots/learn-signs-all-en.png` (needs `puppeteer-core` for the second one).

## License

MIT. See [LICENSE](LICENSE).


## Demo / portfolio project

Static GitHub Pages site. Data stays in your browser. Sample data is fictional and results are not professional, legal, medical or financial advice.

By Yousef Khames · من تطوير يوسف خميس
