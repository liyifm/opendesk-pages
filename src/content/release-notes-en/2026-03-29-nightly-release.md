---
title: "Headless mode and skill export"
---

# Nightly build · 2026-03-29

## New features

- Use `--headless` to run without the interactive interface, for example `opendesk -c "do something" --headless`.
    - In headless mode, basic tool-call steps and results go to stdout without rendering the terminal UI.
    - Scripts and other tools can consume the output without parsing terminal control sequences.
- Invoke a skill with `/skillName`. Skill frontmatter now supports `disable-model-invocation` and `user-invocable`.
- Use `/export skill skillName` to export a skill as a ZIP archive.

## Improvements and fixes

- Fixed an intermittent issue where the last part of a streamed response was missing from the display.
