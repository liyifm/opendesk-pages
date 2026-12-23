---
title: "OpenDesk 0.3.3 – Slide editing, file previews, and security gateway policies"
summary: "Generate and present slides in the file explorer, preview file links in conversations, and edit your profile and memories. The security gateway adds a policy console and records which skills caused malicious actions."
---

# OpenDesk 0.3.3 release notes

## Highlights

OpenDesk 0.3.3 includes the following changes since 0.3.2.

### Interface and usability

- Built on [GenOffice](https://github.com/genspark-ai/genoffice), [@bitclub.ai/opendesk-office](https://www.npmjs.com/package/@bitclub.ai/opendesk-office) adds a presentation editor to the file manager. Create and edit slides with AI generation, presenter view, animations, charts, and digital ink. Opening the editor focuses the workspace. Reopening the sidebar preserves the layout.
- Added file path detection in messages. Click a path to preview the file in the right panel.
- A new copy button has been added to the message code block. The issue regarding the display of code blocks in dark mode has also been resolved.
- Message toolbars now offer actions based on the author. Edit or regenerate a user message, or fork the task from an agent message.
- The content in the input field on the homepage is automatically remembered, and it can be cleared with one click.
- A confirmation dialog box will appear when the main window is closed, to prevent accidental loss of ongoing tasks.
- Reduced startup time by initializing components asynchronously.

### New features

- Personal profiles and memories can be edited visually. You can add, delete, or modify profiles, workspace memories, and global facts directly in the memory panel.
- The security gateway now includes a policy console, allowing users to monitor the status of block actions in real time and configure policies accordingly.
- We have introduced a new HarmonyOS skill fallback strategy and sunset mechanism. Combined with a built-in recovery knowledge base, this approach enhances the robustness of skill execution on HarmonyOS devices.
- Added a shared Tailcard mechanism to model requests and redesigned the hook system so plugins can append guidance to future requests.
- (CLI) Supports `opendesk serve --mode opencode`. It also allows configuration of external permission rules using `--use-config-permissions`.
- (CLI) Disables the rendering of all messages from Markdown to HTML in CLI mode. This helps prevent the issue where marked occasionally causes the event loop to get stuck due to incorrect regular expressions.

### Other fixes

- Task groups use the last update time for sorting. The “Last week” group now covers the past seven days.
- Fixed the compatibility issue between `max_tokens` and `max_completion_tokens` during model validation. This issue affected the functionality related to verifying the availability of certain OpenAI models.
- Hide the debugging menu in non-developer mode;

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.3"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
