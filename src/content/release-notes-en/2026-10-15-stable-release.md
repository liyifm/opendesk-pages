---
title: "OpenDesk 0.3.8 – File recovery, compact task output, and conversation navigation"
summary: "Linux and OpenHarmony gain dynamic sandboxing and a recycle bin for accidentally deleted files. Choose compact or detailed output, save and autofill passwords in the embedded browser, and benefit from lower rendering memory use and clearer model errors."
---

# OpenDesk 0.3.8 release notes

## Highlights

Compared to version 0.3.7, the following updates have been implemented in version 0.3.8:

## Interface and usability

- Switch between minimal and detailed output in Settings. Minimal mode scrolls through task status updates and leaves tool execution details collapsed by default.
- Use the turn navigator on the left side of the conversation to jump to an earlier exchange.
- The Linux version supports rounded window borders, ensuring consistency with experiences on other platforms.
- A new "Resend" option has been added to user messages. This feature allows for retaining existing conversations, and re-sending historical requests as is at the end of the conversation.
- 
## New features

- Implementing dynamic terminal sandboxing on the Linux platform through user-mode file system.
- Implementing dynamic sandboxing for terminals under OpenHarmony based on libc user-level hooks (supports zsh/bash);
- Supports the File Recycle Bin function. It allows users to backup files that have been deleted by agents. These files can be retrieved through the Recycle Bin interface within 7 days. To utilize this feature, users need to enable the Sandbox feature in their task settings and select the option to “save deleted files to the Recycle Bin”.
- The built-in browser now includes a new account and password management feature: it identifies the login form and asks whether the password should be saved. The password is encrypted and stored by the system. A “clear password” option is also available in the task browser menu.
- In the plugin system, the hook parameter `shell.env` now includes additional information about the shell type used (bash/zsh/powershell). Plugins can inject environment variables based on the actual shell being used.

## Other fixes

- Model configuration allows selecting models from the provided list. It’s still possible to manually enter model names as well.
- OpenDesk unloads task views that have been idle for a long time and avoids rendering very large conversation turns repeatedly, reducing sustained memory use.
- Standard mode now permits read-only access to common non-credential paths and system directories. Checking whether a path is writable, opening a directory, or encountering a missing file no longer triggers an approval prompt.
- The operation on user messages can be categorized into two types: “redo” (running the message again after removing subsequent contents) and “resend” (sending the message again at the end of the conversation).
- Windows’ dynamic sandbox mechanism has been replaced with Microsoft Detours for intercepting API calls. This improvement enhances the performance of high-frequency file operations, and it no longer relies on virtual drive letters.
- The storage layer now manages database resource lifecycles and aggregates file-index statistics. If SQLite is unavailable, it falls back to a WASM database.
- Changing the storage backend or embedding model now brings the file index up to date and clears stale vectors and text chunks.
- Fixed the issue where the asar path in the packaged files causes failure in starting the security gateway.
- OpenDesk distinguishes model-service errors from network errors and skips automatic retries for failures that a retry cannot resolve.
- Model requests now default to a 300-second timeout to accommodate the first request with a very long context.
- Fixed restoration of usage data and compaction of file-read state during context compaction, improving stability in long conversations.
- Optimized the size of Windows installation packages.
- Fixed the deadlock issues that occurred when opening folders in Linux, as well as the decoding problems related to shell output streams.
- Fixed the issue where tabs become stuck due to internal failures in Electron. This problem is now resolved through an automatic recovery mechanism.
- Fixed the issue where the grep tool sometimes causes incorrect numbering in certain scenarios.
- Fixed an issue in the readFile tool, where files starting with long ASCII sequences were not correctly recognized during encoding process.
- Fixed errors in the breadcrumb paths displayed in the file preview panel under Windows operating systems.
- Fixed a case where entering a goal at the start of a task prevented automatic task naming.
- Fixed the issue where the navigation settings became unhighlighted after switching applications in the sidebar.
- Fixed the issue where the ModelScope model list displayed duplicate entries when paged in the MCP market.
- Corrected detection of vision support for deepseek-v4.1-flash and updated the model information for qwen3.8-flash-next.
- Fixed the left navigation button losing its highlight when switching from Memory to File System.
- Fixed the issue where text copied from PPT files on Windows systems would be displayed as images when pasted into OpenDesk.
- Fixed the issue where the estimation of image information tokens was inaccurate.
- Fixed text enclosed in tildes unexpectedly appearing with strikethrough in the desktop task view.
- When connecting to third-party intelligent agents via ACP, idle connections are automatically released to prevent exhaustion of the maximum number of sockets per host.
- Built-in skills are loaded based on the configured platform. Skills that rely on the host's inline rendering capabilities are no longer injected into Cli.
- OpenDesk now automatically recovers from a GPU renderer failure to avoid a prolonged blank window.
- Fixed the issue where telemetry initialization failed in certain environments due to missing dependencies.
- When the width of the left sidebar becomes insufficient, the buttons automatically hide, leaving only the icons visible. The target panel still displays properly on narrow widths.
- Fixed the dark-theme styling of AskUser, plan-exit, and permission dialogs, corrected light-theme prompt panels, and aligned the margins of tool blocks and prompts.
- Fixed the issue where line numbers were displayed incorrectly during rendering of multi-line code blocks.
- The task floating window can be permanently closed within the small window.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.8"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
