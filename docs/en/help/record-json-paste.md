---
title: "Paste record JSON"
description: "Pastes a record copied in json format into the add or edit screen of another app. Only fields whose field code and field type both match are filled in."
---

# Paste record JSON

Pastes a record copied in json format into the add or edit screen of another app. Only fields whose field code and field type both match are filled in.

## What it does

Pastes a record from one app into the add or edit screen of another app in one go. Use it to carry records between apps with a similar structure, or to enter test data.

## How to use it

1. On the record view of the source record, open the popup, set [Record format](./record-format) to json and press [Grab Copy](./grab-copy).
2. Open the <b>add or edit screen</b> of a record in the destination app and open the popup. The preview has become a paste area and the button reads "Paste".
3. Press <kbd>Ctrl</kbd>+<kbd>V</kbd> in the paste area. The fields that will be pasted are shown as chips.
4. Click a chip to exclude a field you do not want to paste (click again to restore it).
5. Press "Paste" to fill in the screen. Check the content, then press kintone's "Save".

## Pasting rules

- Only fields whose <b>field code and field type both match</b> are pasted. The others are listed under "Skip".
- For drop-downs, radio buttons, check boxes and multi-choice fields, only options that exist in the destination are applied.
- For lookups, the value is entered and the lookup is then run.
- Tables are rebuilt to fit the destination's columns, and only matching columns are applied.
- JSON in the kintone REST API form (`{"record": {…}}`) is also accepted.

## Fields that cannot be pasted

Attachments, calculated fields, record number, created by / updated by, created / updated datetime, status and similar fields are excluded.

::: tip
Nothing is saved when you press "Paste". It only fills in the input fields, so press kintone's "Cancel" if you want to discard it.
:::

---

[日本語](/help/record-json-paste)
