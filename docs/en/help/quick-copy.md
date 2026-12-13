---
title: "Click to copy"
description: "Copy a cell, row or record in the list view, or a field value in the record view, with a single click. This setting chooses what a click in the list view copies (cell / row / record / link)."
---

# Click to copy

Copy a cell, row or record in the list view, or a field value in the record view, with a single click. This setting chooses what a click in the list view copies (cell / row / record / link).

## What it does

Click a value on a kintone screen and it is copied to the clipboard. The copied area flashes orange for a moment.

- <b>List view</b>: click to copy a cell, a row or a record
- <b>Record view</b>: click to copy a field value, or a cell of a table or a related records list

## Choosing what a click copies in the list view

Switch it with "[List] Table click range" in the kinToys popup.

<table>
<tr><th>cell</th><td>Copies only the value of the clicked cell.</td></tr>
<tr><th>row</th><td>Copies the clicked row as csv / tsv, with the columns shown in the list.</td></tr>
<tr><th>record</th><td>Fetches the whole record of the clicked row (including fields not shown in the list) and copies it. Choose the format with <a href="./record-format">Record format</a>.</td></tr>
<tr><th>link</th><td>Copies the URL of the record in the clicked row (<code>https://…/k/APP_ID/show#record=NUMBER</code>).</td></tr>
</table>

Choose the delimiter with [Delimiter (csv / tsv)](./delimiter).

## Copying in the record view

Click the value part of a field to copy it. Multi-line text keeps its line breaks. Tables and related records lists can be copied cell by cell.

## When nothing is copied

- Links, attachments and other items that already do something when clicked (navigation, download)
- A row being edited in the list view. kintone's standard double-click-to-edit still works as usual
- The add and edit screens of a record (typing takes priority)
- Empty cells, when the range is cell

To pause click-to-copy for a while, use [kinToys on / off](./toggle).

---

[日本語](/help/quick-copy)
