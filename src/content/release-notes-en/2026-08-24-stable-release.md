---
title: "OpenDesk 0.3.4 – Extensible plugins and a floating window for background tasks"
summary: "Extend OpenDesk with the plugin system and app SDK. Follow background tasks in a floating window, edit Word and Excel files with AI from the task view, set model reasoning budgets, and manage security gateway rules from the sidebar."
---

# OpenDesk 0.3.4 release notes

## Highlights

In comparison to version 0.3.3, the following updates have been implemented in version 0.3.4:

## Interface and usability

- When the sidebar is collapsed, additional task icons are displayed. This allows for quick access to the task menu and switching between tasks without the need to expand the sidebar again.
- When entering the background in the OpenDesk window, a small preview window will automatically appear, showing the progress and resource usage of the current task. This feature needs to be enabled manually via the settings interface.
- The application menu has been reorganized into a simple list format, and the task icons have been redesigned. The default positions of these elements can be adjusted in the settings interface.

## New features

- Introduce the plugin system and related plugin development skills. Developers can create plugins in OpenDesk through conversations.
- Implement a universal Tailcard mechanism for conversations, allowing the insertion of tail-end prompts during LLM conversations to improve compliance with instructions.
- Supports automatic identification of common file types in the dialog interface, allowing the preview interface on the right to be opened automatically.
- In the preview interface on the right side, it supports the preview and editing of Word, Excel documents, as well as code files. Basic features such as highlighting code and folding sections are also available.
- The `use-harmony` skill can automate multiple HarmonyOS devices at the same time.
- Supports configuring models using environment variables for the Cli version.

## Other fixes

- Fixed system proxy detection on HarmonyOS. OpenDesk now passes the system proxy settings to every shell command.
- Fixed the issue where error notifications were hidden behind a floating layer, preventing users from seeing them when the modal window is open.
- Optimized rendering performance for reasoning blocks.
- Fixed the issue where some components still displayed incorrectly in dark mode settings.
- When users click the mouse outside of the modal window, the modal window containing the input form will no longer close automatically, thereby reducing accidental clicks by users.
- Fixed errors in some tasks using glm-5.3, which does not support turning off reasoning.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.4"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
