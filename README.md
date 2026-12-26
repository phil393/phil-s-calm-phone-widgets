# phil-s-calm-phone-widgets

Handwritten iPhone widgets made with Claude: black ballpoint on white paper, white ink on black at night. All content here is sample data.

![Day widget](previews/day.png)

## Status

| Widget | State |
| --- | --- |
| Day | Built. Passes the preview checks, not yet confirmed on a real iPhone |
| Run Trail, Road, Fuel, Grocery, People | Not started |

## What is here

- `widgets/day/`: the widget (`widget.js` is generated, so change `tools/build_day.py`)
- `tools/build_day.py`: builds `widget.js` (`pip install fonttools brotli`)
- `tools/test_day.js`: tests the clock, ticks, undo and daily reset
- `tools/check_day.sh`: runs Claude's iphone-widget-builder checker on each mode
- `tools/preview_day.js`: draws `previews/day.png` after a check
- `experiments/ink-test/`: the first handwriting test

## Limits found while building

- Claude widgets have no handwriting font, so each letter is drawn as a path.
- Widget code can be 64 KB at most, and all timeline pictures of one size 400,000 characters. The letter outlines are simplified to fit.
- Ticks are saved only on the phone.

## Font

Letters come from Reenie Beanie by James Grieshaber, under the SIL Open Font License 1.1. See `fonts/reenie-beanie/LICENSE`.
