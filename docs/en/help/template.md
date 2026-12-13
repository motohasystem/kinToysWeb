---
title: "Templates"
description: "Build text such as an email body by writing %field_code% where a record value should go. You can save several templates by name and switch between them."
---

# Templates

Build text such as an email body by writing %field_code% where a record value should go. You can save several templates by name and switch between them.

## What it does

Fills the values of a kintone record into text you prepared in advance, and copies the result. Create an email body, a chat report or a prompt for a generative AI from a record in an instant.

## Creating a template

1. Open the options page from "options" in the popup.
2. Enter a "Template Name" and write the template in the text area.
3. Press "save". Saved templates can be selected from "History".

## Syntax

Write a field code between `%` signs where the value should go.

```text
Dear %company_name%,

Invoice number: %invoice_number%
Total: %total_amount%
```

For a table (subtable), the part between `%TABLE_FIELD_CODE{` and `}%` is repeated for every row.

```text
Items:
%items{
%item_name%  x%quantity%  %amount%
}%
```

- Field codes are case-sensitive.
- A field code that does not exist is left as it is.
- In the record view, number and calculated fields are filled in as displayed on screen (with thousands separators and units).

## Copying with a template

Select template in [Record format](./record-format) in the popup.

- [Grab Copy](./grab-copy) in the record view: fills in the record on screen.
- [Grab Copy](./grab-copy) in the list view: fills in each record on screen, one after another.
- Clicking a row in the list view ([click to copy](./quick-copy) with record): fills in the record of that row.

## Managing and moving templates

Open "Manage templates" on the options page to reorder, delete, import and export templates.

::: tip
Templates are saved only in the browser on this device and are not synced between devices. To use them on another device, export them to a JSON file and import it there.
:::

---

[日本語](/help/template)
