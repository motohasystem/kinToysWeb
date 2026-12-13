---
title: "Copy / paste field settings"
description: "In the form editor's field settings dialog, ⬆️ copies the settings as JSON and ⬇️ pastes them into another field."
---

# Copy / paste field settings

In the form editor's field settings dialog, ⬆️ copies the settings as JSON and ⬇️ pastes them into another field.

## What it does

When you open a field's settings dialog in the app's form editor, <b>⬆️ (copy)</b> and <b>⬇️ (paste)</b> icons appear next to the title.

- <b>⬆️</b>: copies the settings in the open dialog to the clipboard as JSON.
- <b>⬇️</b>: applies the JSON in the clipboard to the open dialog.

Use it when creating several fields with the same settings, or when preparing the same field in another app. Because the JSON is plain text, you can also edit it before pasting, or have a generative AI write it.

## How to use it

1. Open the settings dialog of the source field and press ⬆️.
2. Open the settings dialog of the destination field and press ⬇️.
3. Check the content and press "Save" in the dialog.

## Settings that can be copied

- Field name, field code, "Hide field name", required, prohibit duplicate values
- Default value, minimum / maximum length or value, thousands separators, unit, decimal places
- Options (items and their order, layout, default selection)
- Formula and display format; default values of date, time and datetime fields
- Link type, attachment thumbnail size, settings of user / department / group selection
- Related records: conditions, displayed fields, sort order, additional filter, maximum number of records
- Lookup: field mappings, displayed fields, default filter, sort order

Between different field types, only the settings they have in common are applied.

## Settings that cannot be copied

Settings chosen in a separate dialog are not applied automatically.

<table>
<tr><th>"Datasource App" of related records</th><td>Select it by hand before pasting.</td></tr>
<tr><th>"Datasource App" and "Key Field" of a lookup</th><td>On a new field, select the datasource app by hand and then paste. They cannot be changed on a saved field.</td></tr>
<tr><th>Default value of user / department / group selection</th><td>Set it by hand.</td></tr>
</table>

## Notes

- When pasting into another app, settings that refer to fields that do not exist are skipped.
- Turn off "Copy field settings as formatted JSON" on the options page to copy single-line JSON. Both forms can be pasted.

---

[日本語](/help/field-setting-copy)
