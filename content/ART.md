# Site imagery (public/images)

Source files are the 5x artboard PNGs in `/images` (not served). Each is exported at web size:
banners as WebP 1920px wide (quality 78), covers as JPG 1280px wide (quality 80, mozjpeg).

## Banners (public/images/art)

| File | Source | Used in |
|---|---|---|
| hero.webp | Artboard 32 (paper planes over the city) | homepage hero |
| practice.webp | Artboard 10, right 20% cropped (student coding on a terrace at sunset) | homepage chapter 01 |
| proctored.webp | Artboard 34 (clock tower at sunrise) | homepage chapter 02 |
| ready.webp | Artboard 27 (running track, start line) | homepage chapter 03 |
| stories.webp | Artboard 8 (students around a laptop) | homepage student stories |
| metro.webp | Artboard 35 (metro at golden hour) | homepage closing CTA, `Band` closing CTA |
| contests.webp | Artboard 38 (chessboard) | /contests banner |
| courses.webp | Artboard 20 (campus building) | /courses banner |
| prep.webp | Artboard 22 (open-plan office) | /prep banner |
| students.webp | Artboard 5 (students at laptops) | /students banner |

## Covers

| File | Source |
|---|---|
| guides/how-to-prepare-for-campus-placement.jpg | Artboard 37 |
| guides/capgemini-game-based-aptitude-test.jpg | Artboard 6 |
| guides/what-is-a-proctored-exam.jpg | Artboard 18 |
| guides/time-speed-distance.jpg | Artboard 23 |
| guides/pseudo-code-questions.jpg | Artboard 2 |
| guides/fresher-resume-format.jpg | Artboard 15 |
| guides/hr-interview-questions.jpg | Artboard 28 |
| guides/improve-college-placement-record.jpg | Artboard 26 |
| guides/code-nova-2-results.jpg | Artboard 14 |
| contest/code-nova-3.jpg | Artboard 1 |

Unused so far: Artboards 3, 4, 7, 9, 11, 12, 13, 16, 17, 19, 21, 24, 25, 29, 30, 31, 33, 36.

**Rule: no readable text in banner art** (book spines, screen UI, signs). Screen readers, search and translation can't read it (issue #28). Put words in the page; show the product with real screenshots in `public/images/app`.
