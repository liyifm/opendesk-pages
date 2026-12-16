---
title: "File editing, image input, and context inspection"
---

# Nightly build · 2026-05-11

## New features

- Use `/context` in the CLI to inspect current context usage.
- Paste images into the desktop message box when using a multimodal model.
- Edit files directly from the desktop workspace preview using [Monaco Editor](https://github.com/microsoft/monaco-editor), the editor behind VS Code. Clicking a file tool call opens the corresponding location, such as line 170 of `foo.txt`.

## Improvements and fixes

- Fixed file-read errors caused by mismatched chardet versions.
- Desktop now uses Maple Mono as the default monospace font for code blocks and other fixed-width text.
- Background tasks can start their embedded browser before it is needed. Desktop releases a task’s browser after five minutes of inactivity to free memory.
