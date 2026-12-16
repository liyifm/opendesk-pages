---
title: "Undo and redo, file search, and the Node protocol"
---

# Nightly build · 2026-03-22

## New features

- Use `/undo` to roll back a specified number of messages and `/redo` to restore them.
- The grep and glob tools can now search for files and patterns in a repository.
- Type `@` in the message box to complete a file path.

    <video src="/assets/videos/en/complete-file-path.mp4" aria-label="Complete a file path in the CLI" controls playsinline preload="metadata">
      <track kind="captions" src="/assets/videos/en/complete-file-path.vtt" srclang="en" label="English" />
    </video>

- Subtask management now supports two more operations.
    - Tools can append messages to a subtask so you can continue a complex piece of work.
    - Use `/stop` to stop a subtask while its parent keeps running.
- OpenDesk supports OpenClaw’s WebSocket-based node protocol, so an OpenClaw node can connect to OpenDesk.

## Improvements and fixes

- Revised the attemptCompletion prompt. If the model needs a reminder to finish a conversation, OpenDesk now hides that reminder from the reader by default.
- Fixed file sending with the latest Feishu plugin. You can update the plugin while using OpenDesk.
- Bash, Zsh, and PowerShell tools now time out by default so a stalled command can no longer hold up the entire task.
