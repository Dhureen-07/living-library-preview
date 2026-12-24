# The Living Library · South Campus

[Visit the interactive preview](https://dhureen-07.github.io/living-library-preview/)

A first-person study space for exploring engineering and computing. This independent WebGL interpretation of NIE Mysuru uses simulated shelving. It is not an official catalogue or an architectural survey.

## South Campus · architectural edition

The opening is a line study of the actual WebGL room. Scroll dissolves those outlines into the finished space. Move the pointer to shift the perspective. Enter library runs the approach, and Enter now finishes it immediately. Visitors who prefer reduced motion start with full materials and skip camera travel.

The reading rooms use curved upholstered seating, rounded reading tables, pendant lamps and lit metal racks. The floor controls move one stop at a time. Page Up and Page Down use the lift from the hall. Choosing floor three from floor one includes a stop on floor two.

The public build is visitor-only. The separate owner panel and persistent loan database require the private server and are deliberately absent from Pages. The preview cannot change campus records.

## Walk in and sit down

1. Scroll or swipe through the entrance. Reverse your scroll to step back, or use Enter library. Skip to shelves goes directly to electrical engineering.
2. Choose a floor from the lower toolbar. The glass lift moves between floors. Choose Departments for a direct route, or walk using WASD and drag to look. Shift speeds up movement.
3. Select a cover or search with /. Inspect 3D lets you rotate and zoom. Choose **Read at desk** on an available copy. Follow the book to the chair or press Skip.
4. Use **Read text** for the enlarged guide and **Answer** for the worked response. Selected titles also link to external resources. Choose **Shelf** or press Escape to return to the selected copy.
5. Try Discover for the curved gallery. Swipe, scroll or use the arrow keys to browse. Pick up opens the book. List offers a direct alternative.

Each department has an original study guide with a question and response. These are independent notes shared by titles in that department. For six further lessons, search for Feedback. Desk reading is a visual study session and does not issue a loan. Borrow and Return simulate circulation separately.

## Floors

| Floor | Departments |
| --- | --- |
| 01 | Electrical, Mechanical, Civil |
| 02 | Computer Science, Mathematics and Physics, Electronics and Communication |
| 03 | Artificial Intelligence, Machine Learning, AI Agents, Blockchain, Generative AI, Prompt Engineering, Cybersecurity |

The preview starts with 364 individually addressed copies. Each of the 13 racks has four shelves of seven. Multiple copies share a title. Titles include academic references, research papers and original sample field notes. The covers are generated illustrations. No campus records, owner tools or private photographs are distributed.

## Appearance and navigation

Auto switches the interface and scene based on your device clock and a seasonal daylight approximation. Light and Dark override it. The browser remembers your choice. M toggles the map. Home resets the viewpoint. Reduced motion skips guided travel. Use Lightweight view for a catalogue without movement. On narrow screens the bottom toolbar scrolls horizontally.

## Reading resources

- [OpenStax calculus](https://openstax.org/books/calculus-volume-1/pages/1-introduction) and [physics](https://openstax.org/books/university-physics-volume-1/pages/1-introduction)
- [MIT OpenCourseWare signals and inference](https://ocw.mit.edu/courses/6-011-introduction-to-communication-control-and-signal-processing-spring-2010/resources/mit6011_s10_coursetextbook_pdf/)
- [Statistical learning](https://www.statlearning.com/), [Deep Learning](https://www.deeplearningbook.org/) and [Computational Agents](https://www.artint.info/3e/resources/index.html)
- [Mastering Bitcoin](https://github.com/bitcoinbook/bitcoinbook), [AI Agents in Action](https://www.manning.com/books/ai-agents-in-action) and [Prompt Engineering in Practice](https://www.manning.com/books/prompt-engineering-in-practice)

## Local use and checks

Open `index.html` in a WebGL 2 browser or run `python -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/. Sample loans reset on reload. Saved items are browser-local.

With Node.js and Chrome installed, run `npm install --no-save playwright` and `node preview-test.cjs`. The test opens the HTML in Chrome with a 390 × 844 emulated touch viewport and saves images in `evidence/`. It exercises the entrance, gallery, lending, reader, return to the shelf, theme, lift, AI Agents rack and catalogue count.

For feedback, include screen size, browser and the step where the experience diverged from what you expected. Please omit personal information.

