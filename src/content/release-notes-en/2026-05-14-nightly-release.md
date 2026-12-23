---
title: "Model context settings and tool-call error recovery"
---

# Nightly build · 2026-05-14

## New features

- Set a model’s context window manually in Settings so automatic compaction works with private model names.
- Select the system font from the menu.

## Improvements and fixes

- Improved fast context-size estimation to fix missed automatic compaction on long conversations.
- Task memory now better preserves the original request and workflow during compaction.
- Fixed file-read errors caused by mismatched chardet versions.
- Fixed system proxy detection for several search tools.
- Added live parsing and error recovery for tool calls. OpenDesk can detect and roll back malformed calls as the model produces them.
- Fixed automatic access to the task artifacts directory so rereading compacted context no longer triggers a permission prompt.
