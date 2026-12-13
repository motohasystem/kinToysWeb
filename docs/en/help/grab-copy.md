---
title: "Grab Copy"
description: "Copies the content of the current screen in one go: the whole table in list and report views, or the single record in the record view. The result is shown in the preview."
---

# Grab Copy

Copies the content of the current screen in one go: the whole table in list and report views, or the single record in the record view. The result is shown in the preview.

## What it does

Press the "Grab Copy" button in the popup to copy the content of the current kintone screen to the clipboard in one go. You can check what was copied in the "Clipboard Preview" on the right.

Open the popup from the kinToys icon in the toolbar, or with the shortcut <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>.

## What happens on each screen

<table>
<tr><th>List view</th><td>Copies the table on screen as csv / tsv, according to the <a href="./delimiter">delimiter</a>. When <a href="./record-format">Record format</a> is json it copies JSON; when it is template it copies each record on screen filled into your <a href="./template">template</a>.</td></tr>
<tr><th>Report view</th><td>Copies the result table as csv / tsv.</td></tr>
<tr><th>Record view</th><td>Copies the record on screen in the format chosen in <a href="./record-format">Record format</a> (csv/tsv, json or template).</td></tr>
<tr><th>Add / edit screen</th><td>The button changes to "Paste" and you can <a href="./record-json-paste">paste record JSON</a>.</td></tr>
</table>

## Troubleshooting

- "Invalid URL detected" is shown: run it with a kintone page (`https://*.cybozu.com/k/`) open. Right after installing or updating the extension, reload the kintone tab.
- It cannot be used on the form settings screen (app settings).
- If [Image copy](./image-copy) is enabled in the options, the record view copies an image instead of text.

---

[日本語](/help/grab-copy)
