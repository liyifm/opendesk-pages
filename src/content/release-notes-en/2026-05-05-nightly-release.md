---
title: "Multi-agent support, Plan Mode, and task automation"
---

# Nightly build · 2026-05-05

## New features

- Added agent registration and automatic selection of an agent based on the type of subtask being created.
- Added Explore and Plan agents. Plan Mode now delegates repository exploration and planning to them to reduce context use and improve plans.
- CLI users can set shortcuts for switching modes and models in `/config`.
- Desktop users can choose Enter or Ctrl+Enter to send a message using the menu next to Send.
- Desktop adds an automation app for creating recurring, scheduled, and on-demand tasks from a graphical interface or a template.

## Improvements and fixes

- Updated the OpenClaw compatibility layer for version 5.3 of its Plugin SDK so recent Weixin plugins can run again.
- Temporarily suppressed command-execution permission prompts to reduce false positives.
- Replaced synchronous file reads and writes to reduce stalls when tasks run concurrently.
- Tasks started from channels such as Feishu and Weixin now have more readable names.
- ReadFileTool can now return a range of lines or bytes. Line numbers in the result help the model interpret partial reads.
- Removed Markdown-to-HTML rendering from the CLI to improve TUI responsiveness.
- Fixed incomplete tool displays for skills loaded with `/skillName` and message-format compatibility with DeepSeek V4 models.
- Desktop opens a setup wizard when no default model is configured.
- Added filtering and list views to the desktop log viewer and improved logging performance.
- Reworked the desktop skill marketplace and its backend. It now retrieves skills directly, including on HarmonyOS devices where some marketplace CLIs cannot run.
- Redesigned the desktop calendar, added drag-and-drop, and made agent-created events use the same cards as the calendar app.
- Updated the desktop sidebar and improved the display of multiple subtasks under one task.
- Desktop supports Ctrl+Plus and Ctrl+Minus to zoom, and Ctrl+0 to reset.
- Desktop supports global npm and pip environments outside the home directory.
- Updated the desktop log viewer, Markdown pages, and tool cards, and documented the rendering style for future tools.
