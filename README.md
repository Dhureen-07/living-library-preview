# The Living Library

[Open the interactive visitor preview](https://dhureen-07.github.io/living-library-preview/)

A walk through a university library, built with WebGL 2 and native browser controls. The interior is an original interpretation inspired by NIE Mysuru. This is an independent design preview with 88 sample copies. It does not represent campus inventory or an official lending service.

## A two-minute tour

1. Scroll or swipe through the doorway. Reverse direction mid-approach to step outside. Enter and Skip to shelves are also available.
2. Open Featured discoveries. Use the arrow keys or select a book along the arc, then choose Pick up.
3. Drag the cover to turn it, zoom with the wheel or the on-screen controls, and open Availability. Escape steps back.
4. Try Departments, switch floors or press / to search. Look up Feedback for original control systems lessons.
5. Try a simulated loan. Reloading the page resets circulation. Saved books can stay in this browser.

Use WASD to walk, drag to look, M for the map and Home to reset. The entrance offers a lightweight catalogue. The interface respects the device's reduced motion setting.

## Run locally

Download `index.html` and open it in a modern browser, or run `python -m http.server 8000 --bind 127.0.0.1` from the repository and open http://127.0.0.1:8000/. No build tools, credentials or cloud database are required.

## Scope and feedback

The geometry, procedural jackets and sample lessons are part of the preview. The private catalogue, source photographs, administrator tools, live AI services and persistent circulation server are excluded. Keep this repository limited to shareable visitor content.

For feedback, include your screen size, browser, the step you tried, what happened and what you expected. Please omit personal information and account details.

## Check the visitor journey

With Node.js and Chrome installed, run `npm install --no-save playwright` and then `node preview-test.cjs` from the repository root. The script opens the local HTML in Chrome at a 390 × 844 emulated touch viewport. It checks the swipe entrance, gallery navigation, inspection, loan state, return, catalogue count and absence of an administration entry. It saves portrait screenshots in `evidence/`. This is browser emulation. Device performance can vary.
