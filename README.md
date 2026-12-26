# phil-s-calm-phone-widgets

Handwritten iPhone widgets made with Claude: black ballpoint on white paper, white ink on black at night. All content here is sample data.

![Day widget](previews/day.png)

## Status

| Widget | State |
| --- | --- |
| Day | Version 2: numbers, one insight, the next move. Real data is read each morning by a scheduled Claude task |
| Run Trail, Road, Fuel, Grocery, People | Not started |

## What is here

- `widgets/day/`: the widget (`widget.js` is generated, so change `src.js` and run `tools/build_day.py`), with sample data in `data.json`
- `tools/build_day.py`: builds `widget.js` (`pip install fonttools brotli`)
- `tools/test_day.js`: tests the clock, what comes next, ticks, undo, daily reset and bad data
- `tools/check_day.sh`: runs Claude's iphone-widget-builder checker at fixed moments
- `tools/preview_day.js`: draws `previews/day.png` after a check
- `experiments/ink-test/`: the first handwriting test

## Limits found while building

- Claude widgets have no handwriting font, so each letter is drawn as a path.
- Widget code can be 64 KB at most, and all timeline pictures of one size 400,000 characters. The letter outlines are simplified to fit.
- Ticks are saved only on the phone. They do not change Notion or Todoist.
- Widgets cannot read banks, QuickBooks, Strava or Apple Health.
- Real data and the daily task's text stay out of this public repository.

## Font

Letters come from Reenie Beanie by James Grieshaber, under the SIL Open Font License 1.1. See `fonts/reenie-beanie/LICENSE`.
