---
title: "Export / import plug-in settings"
description: "Saves a plug-in's settings to a JSON file and loads them into the same plug-in in another app or environment."
---

# Export / import plug-in settings

Saves a plug-in's settings to a JSON file and loads them into the same plug-in in another app or environment.

## What it does

Saves the settings of a kintone plug-in to a JSON file (export) and loads them into the same plug-in in another app or environment (import). Use it to move settings from a development environment to production, or to keep a backup.

## How to use it

Open a plug-in's settings screen from the app settings. Two buttons appear at the bottom left of the screen.

<table>
<tr><th>⇩ download</th><td>Downloads the saved settings as a JSON file, named <code>FIRST_8_CHARS_OF_PLUGIN_ID-SUBDOMAIN-APP_ID.json</code>.</td></tr>
<tr><th>⇧ upload</th><td>Choose a JSON file and a confirmation dialog lists its content. Press "OK" to save it as the plug-in's settings.</td></tr>
</table>

After importing, press kintone's "Update App" to apply it to the live app.

## Things to note

- What is exported is the <b>saved settings</b>. Anything entered on screen but not yet saved is not included.
- Importing <b>overwrites</b> the plug-in's settings with the content of the file.
- For plug-ins whose settings contain field codes or app IDs, review them to suit the destination environment.
- Some plug-ins keep secrets such as API tokens in their settings. Handle exported files with care.

---

[日本語](/help/plugin-config)
