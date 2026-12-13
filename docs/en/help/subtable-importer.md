---
title: "Subtable importer"
description: "On the add or edit screen, adds the CSV in your clipboard to a table as new rows. The first line is matched against the table's column names."
---

# Subtable importer

On the add or edit screen, adds the CSV in your clipboard to a table as new rows. The first line is matched against the table's column names.

## What it does

On the add or edit screen of a record, adds the CSV in your clipboard to a table (subtable) as new rows. Bring in line items prepared in Excel or elsewhere without typing them one row at a time.

## Setup

1. On the options page, turn on "Enable Subtable Importer" and press "save".
2. Reload the kintone page.

## How to use it

1. Copy a comma-separated CSV whose first line is a header. The header must match the <b>column names (field names)</b> of the table.

   ```text
   Item,Quantity,Unit price
   Apple,3,120
   Orange,10,60
   ```

2. Open the add or edit screen of a record. An orange <b>⬇</b> button appears at the bottom right of the table.
3. Press ⬇ and the CSV rows are appended to the table.

The first time, the browser asks for permission to read the clipboard. Choose "Allow".

## Limitations

- Only commas are supported as the delimiter, and a value cannot contain a comma.
- Only columns where text is typed directly, such as single-line text and number, are filled in. Columns such as drop-downs and dates are left empty.
- Columns whose header does not match are not imported.
- If the clipboard does not contain CSV, nothing happens.

---

[日本語](/help/subtable-importer)
