---
title: "OpenDesk 0.4.2 – Phone-to-PC connections, an interactive terminal, and language packs"
summary: "Find desktop and CLI hosts on the same account and operate their ACP sessions from a phone over WebRTC. This release adds an experimental task terminal, follow-up messages during execution, and Japanese, Korean, and Russian language packs. File search gains BM25 retrieval, task search gains wildcards, and updates include in-app release notes, manual installation on macOS, security improvements, and stability fixes."
---

# OpenDesk 0.4.2 release notes

## Highlights

Compared to version 0.4.1, the following updates have been implemented in version 0.4.2:

## New features

- Send a follow-up while a task is running. In steering mode, OpenDesk picks up the message after a model response or a batch of tool calls finishes, without interrupting work in progress. Choose queuing or steering as the default in General settings.
- The multi-language mechanism has been upgraded to a scalable language package. The language packages can be installed as plugins. In addition to the existing Chinese, English, German, French, Indonesian, and Turkish languages, Japanese, Korean, and Russian languages have also been added.
- Plugin-provided skills can expose their own tools and MCP servers to the model on demand, reducing context usage.
- Task search supports wildcards across titles, workspace paths, and message bodies. You can also search for the literal characters `*` and `?`.
- Supports searching for content within conversations: It allows for full-text search of user messages, assistant text, and code blocks.
- It supports reading-only preview of PDFs in the workspace on the right side.
- Select “Continue from here” under an assistant message to resume from the text already generated if the response was interrupted by an error.
- The macOS desktop app supports automatic updates. An Android build is now available and will be released regularly.

## Other fixes

- The email application supports saving emails as drafts (both local draft folders and IMAP draft folders). It also handles verification of attachment paths properly.
- Plugins can control the visibility of applications and features: Both plugins and built-in capabilities can be used to disable or hide certain applications, or to turn off specific features.
- File management search integrates BM25 full-text indexing and multi-channel retrieval techniques, thereby improving the speed of searches.
- Fixed issues related to saving files in Word, Excel, and PPT formats, as well as importing materials into these documents.
- The configuration wizard for the first startup has been redesigned, and now it supports multiple languages.
- Open the security gateway from Settings → Security Settings. The sidebar shield button and the icon in the app launcher have been removed.
- Unified design for dropdown menus and their styling on the desktop interface.
- The task view has been changed to incremental rendering, making long conversations smoother to scroll through. The sidebar can be expanded or collapsed, and tool invocation cards are updated incrementally, thereby reducing screen lag and GPU usage.
- Queue messages and subsequent supplementary messages are displayed in the same message panel. The cards for received supplementary messages use the same style as the original queue cards.
- The output format of file tools has been optimized. Also, there is a unified mechanism for switching between different tool results.
- It now supports treating multiple assistant outputs that are separated by internal messages as a single message. This eliminates the need to display unnecessary separators between them.
- The evidence card now includes interactive prompts, allowing for shorter periods of inactivity during execution.
- Fixed issues related to the restoration of UI states during the desktop interface redrawing process. Problems such as loss of dropdown menus, displayed settings, and highlighted navigation items were resolved after the interface was repainted or recreated.
- Late tool results no longer overwrite a stopped task’s status. Stopping a task also notifies its running tools.
- Fixed the issue where, during the waiting period for a subtask, the system returned the results from the previous round after the subtask was restarted.
- Plan approval dialogs no longer appear in unrelated tasks. Each request is routed to its task, and a close notification is broadcast when the request is resolved.
- Fixed the issue where task windows were opened during context compression, resulting in the cancellation of the compression process.
- Fixed the issue where the session memory mistakenly marked late messages as having been summarized.
- Large task packages now stream during import and export. OpenDesk removed fixed limits on task count, individual task size, total uncompressed size, and ZIP size. It reports archive corruption if the archive is truncated or the CRC does not match.
- Fixed issues such as the inability to wake up the main window, remaining icons of active browsers, and failure to restore the context of task terminal sessions.
- Date searches in the recent-tasks tool now use day boundaries in the local time zone. Using UTC boundaries could omit matching tasks.
- The edit tool now changes only matched lines. It previously trimmed trailing whitespace throughout the file, adding unrelated changes to the diff.
- Fixed spreadsheet number formatting for the system locale and date handling for workbooks that use the 1904 date system.
- Fixed the issue where the color output of commands was lost when the Cli inline shell panel was used. Now, ANSI color codes are retained, while still ensuring proper recognition of the current directory and coloring of stderr messages.
- Fixed the issue caused by background rendering delays. The tool’s results and compressed content are now stored in external storage, and loaded as needed at startup.
- Fixed the issue where loading multiple images at once caused memory overflow.
- Fixed parsing errors in parallel streaming tool calls, and addressed the issue where uppercase input values caused no recommendations due to case-sensitive handling of text skill names and slash completion.
- The exported tasks no longer contain any internal messages.
- Fixed the issue where HTML emails are difficult to read in dark-colored themes. Also, resolved problems such as duplicate notifications for new emails, errors in encoding SOCKS5-compressed IPv6 addresses, and ineffective proxy bypass mechanisms.
- Fixed issues related to importing certificates using the built-in browser. Now, it’s possible to use the native file selector to read PEM and DER formats. This change takes effect immediately upon import. For self-signed certificates used in internal networks, manual permission can be granted.
- Fixed the issue where browser tools reported errors when manipulating elements within iframes.
- Fixed several issues where the OpenCode server’s responses did not comply with the requirements of version 1.19.6.
- Fixed issues where binary files in the macOS sandbox cannot be executed, as well as problems related to building and testing under HarmonyOS.
- Fixed missing feedback to channel users when a model request failed. The channel now reports non-retryable errors and, for automatic retries, the reason, retry count, and expected wait. Duplicate errors are suppressed for five minutes.
- Fixed issues such as throttling triggered by the official plugin market, misjudgment of streaming response headers during model validation, and repeated retries after the OpenRouter free tier is exhausted.
- The HTML content of emails is processed using DOMPurify before rendering. Plain-text emails are converted into text nodes for rendering purposes.
- Attachment cards and error messages now HTML-escape filenames, titles, and body text to keep executable content from crossing the trust boundary into the renderer.
- When the model provider selects “Skip SSL Verification”, the TLS certificate verification will no longer be disabled globally. This setting only applies to the current request.
- If the permission dialog fails to open, OpenDesk denies the request and continues processing the queue so later requests can proceed.
- The Skill Center refuses to delete the skills root or paths such as `.` and `..`. Skill names cannot contain path separators or control characters.
- The `readFile` function checks the size of the file before loading it. If the size exceeds the allowed limit, it will prompt for segmented reading to avoid exhausting the main process’s memory due to handling large files.
- Images selected with Add File (PNG, JPG, JPEG, GIF, WebP, or BMP) show a thumbnail and are sent as image attachments. Markdown attachments appear as file cards.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.4.2"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
