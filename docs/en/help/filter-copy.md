---
title: "Copy / paste filter conditions"
description: "In the list view's filter dialog, ⬆️ copies the conditions and sort order as JSON and ⬇️ pastes them into another view or app."
---

# Copy / paste filter conditions

In the list view's filter dialog, ⬆️ copies the conditions and sort order as JSON and ⬇️ pastes them into another view or app.

## What it does

<b>⬆️ (copy)</b> and <b>⬇️ (paste)</b> icons appear in the title area of the list view's filter dialog.

- <b>⬆️</b>: copies the current filter conditions, the all / any setting and the sort order as JSON.
- <b>⬇️</b>: applies the JSON in the clipboard to the open dialog.

Reuse a filter you use often in another view or another app, or keep it in a note or chat to share it.

## How to use it

1. In the list view, press the filter icon to open the dialog and press ⬆️.
2. Open the same dialog in the view where you want to paste, and press ⬇️.
3. Press "Apply" in the dialog to apply it to the list.

## JSON format

```text
{
  "conditions": [
    { "field": "Status", "operator": "includes any of", "values": ["In progress"] },
    { "field": "Company", "operator": "contains", "value": "Sample" }
  ],
  "junction": "and",
  "sort": [
    { "field": "Record number", "order": "Ascending" }
  ]
}
```

The field, operator and order names are recorded exactly as kintone shows them in your display language, so the actual text may differ from this example.

## Things to note

- Pasting <b>clears all existing conditions first</b> and then applies the JSON.
- When pasting into another app, conditions on fields that do not exist are skipped.
- Because names are recorded as displayed, the JSON may not apply in an environment where kintone uses a different display language.

---

[日本語](/help/filter-copy)
