---
title: "OpenDesk 0.3.3 – Slide editing, file previews, and security gateway policies"
summary: "Generate and present slides in the file explorer, preview file links in conversations, and edit your profile and memories. The security gateway adds a policy console and records which skills caused malicious actions."
---

# OpenDesk 0.3.3 release notes

## Highlights

Compared to version 0.3.2, the following updates have been implemented in version 0.3.3:

### Interface and usability

- Built on [GenOffice](https://github.com/genspark-ai/genoffice), [@bitclub.ai/opendesk-office](https://www.npmjs.com/package/@bitclub.ai/opendesk-office) adds a presentation editor to the file manager. Create and edit slides with AI generation, presenter view, animations, charts, and digital ink. Opening the editor focuses the workspace. Reopening the sidebar preserves the layout.
- Supports automatic parsing of file paths in messages during conversations. After clicking on a file, a preview window will be displayed on the right side.
- A new copy button has been added to the message code block. The issue regarding the display of code blocks in dark mode has also been resolved.
- Message toolbars now offer actions based on the author. Edit or regenerate a user message, or fork the task from an agent message.
- The content in the input field on the homepage is automatically remembered, and it can be cleared with one click.
- A confirmation dialog box will appear when the main window is closed, to prevent accidental loss of ongoing tasks.
- Supports asynchronous initialization at startup time, thereby optimizing the startup process.

### New features

- Personal profiles and memories can be edited visually. You can add, delete, or modify profiles, workspace memories, and global facts directly in the memory panel.
- The security gateway now includes a policy console, allowing users to monitor the status of block actions in real time and configure policies accordingly.
- We have introduced a new HarmonyOS skill fallback strategy and sunset mechanism. Combined with a built-in recovery knowledge base, this approach enhances the robustness of skill execution on HarmonyOS devices.
- Add a common tail card mechanism to the large model requests, and reconstruct the hook system so that various plugins can add hints to the large model reasoning process through the tail cards in the future.
- (Cli) Supports `opendesk serve --mode opencode`. It also allows configuration of external permission rules using `--use-config-permissions`.
- (Cli) Disables the rendering of all messages from Markdown to HTML in Cli mode. This helps prevent the issue where marked occasionally causes the event loop to get stuck due to incorrect regular expressions.

### Other fixes

- Task groups use the last update time for sorting. The “Last week” group now covers the past seven days.
- Fixed the compatibility issue between `max_tokens` and `max_completion_tokens` during model validation. This issue affected the functionality related to verifying the availability of certain OpenAI models.
- Hide the debugging menu in non-developer mode;

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.3"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
