---
title: "Messaging channels for automations and embedded browser control"
---

# Nightly build · 2026-05-08

## New features

- Desktop automations can send results to a selected channel. A scheduled task configured on your PC can now deliver its result to Weixin or Feishu on your phone.
- Desktop switches to the new task when a message arrives from Feishu or Weixin.
- Use `/use-browser` to open a task-specific browser in the workspace panel. Picture-in-picture keeps the page visible when the panel is collapsed. Its login sessions are separate from the system browser.
- Favorite tasks from the desktop context menu. Favorites appear in a persistent panel below the task list.
- Click an HTML file in the desktop workspace to preview it.

## Improvements and fixes

- Improved fast context-size estimates so automatic compaction triggers reliably on long conversations.
- Improved how task memory tracks the original request and workflow in long conversations.
- Prompts and permissions can specify temporary directories across platforms. HarmonyOS uses `.opendesk-tmp` to keep temporary files out of the home directory, which its terminal uses as the default temporary directory.
