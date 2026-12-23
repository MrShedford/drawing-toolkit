# Drawing Toolkit

Plain HTML, CSS and JavaScript, no build step and no dependencies to install. See `README.md` for what each file is.

## Publishing

- Every push to `main` updates the live site: https://mrshedford.github.io/drawing-toolkit/. Ask before committing or pushing.
- This repo is public: keep private details out of code, content and commit messages.

## Running and checking

- Open it through a server (`npx serve` or `python -m http.server`), not as a file: the heads load with `fetch`.
- There are no automated tests. After a change, click through the pages it touches, both tools, and a tick followed by a reload, at desktop width and at 390px, and check the console.
- The scripts are classic scripts, not modules, and `index.html` loads them in order: three.js, `studio.js`, `lessons.js`, `app.js`.
- The site lives under `/drawing-toolkit/`, so keep every path relative.

## Lessons

- They follow Drawabox's structure: a short reading page, a homework page with a set number of pages, then one page per exercise with numbered steps, why to do it, what to aim for, common mistakes and an example page.
- The writing and pictures are original. Don't copy text or images from Drawabox or any other course; link to it instead.
- Credit every course, book or person a lesson draws on: add it to that lesson's `src` in `js/lessons.js`, and check the link opens. Link books to a publisher or shop, not to scans.
- Write plainly, in Irish/British spelling, speaking to someone who has been drawing for a few years.
- All text is in `js/lessons.js`. An exercise's `id` is its URL, its picture names and the key its ticks are saved under, so renaming one breaks links and loses ticks.
- Ids are shared by lessons and exercises and must be unique. `fifty`, `faces`, `objects` and anything ending in `-homework` are taken.
- Every step, mistake and example page needs its picture: `pic/<id>-1.webp`, `pic/<id>-m1.webp`, `pic/<id>-page.webp`. Reading pages use `pic/read-<lesson>-1.webp`. A new lesson also needs an entry in `COVER` in `js/app.js`.

## Pictures

- `pic/` and `img/` are generated. Change `tools/pics.js` and run `python tools/make_pictures.py '<name pattern>'`; don't edit the images.
- Look at every picture you regenerate. A mistake picture has to show the mistake its text describes.
- Lesson colours are set in two places: `c` in `js/lessons.js`, and `PIG` and `BK` in `tools/figs.js`.

## Tools

- Faces and Objects are both `js/studio.js`. The lists are `HEADS` and `FORMS` at the top. A new entry needs a thumbnail (`make_pictures.py thumbs`), plus `heads/<id>.json` for a head or a case in `formParts` for an object.
- Lessons open a tool with its settings in the URL (`#faces?id=old-man&yaw=-34`). `openTool` in `js/app.js` lists the settings it accepts.

## Design

- Matches Art References (`MrShedford/ArtReferences`, `src/styles`): Open Sans, white, square corners, and colour only from the lesson or the pictures.
- Only use its type sizes: .85, .9, 1, 1.15, 1.4, 1.6, 2.1 and 2.5rem. Weights 400, 600 and 700. Headings at -.02em.
- Use the colour variables at the top of `css/style.css`, and check both light and dark themes.
- Check contrast (4.5:1 for text), keyboard focus and narrow screens.

## Tried and dropped

Don't bring these back unless asked: a sketch log, rating your own work, a box checker, a "draw the shadows yourself" exercise, a "Before you start" page, and lesson figures that stay fixed while the text scrolls.
