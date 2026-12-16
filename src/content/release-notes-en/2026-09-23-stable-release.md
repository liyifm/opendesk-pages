---
title: "OpenDesk 0.3.7 – Shell selection, Windows dynamic sandboxing, and plugin system improvements"
summary: "Adds the Windows dynobox sandbox and support for custom MCP and skill providers. Tasks can be imported and exported in bulk. Long conversations render faster, alongside stability fixes."
---

# OpenDesk 0.3.7 release notes

## Highlights

Compared to version 0.3.6, version 0.3.7 includes the following improvements:

## Interface and usability

- When the width of the input box’s function bar is insufficient, horizontal scrolling is supported to access all functions. This feature also adapts to the scrolling bar style in dark themes.
- The background of the code editor follows the theme of the message panel. The file preview panel uses uniform-width fonts.
- Only explicit Markdown links are rendered as file pills, avoiding false matches.
- The “Requires Interaction” status in the task status window has been properly removed after the interaction prompt processing is completed.
- Added language support for the browser, MCP manager, to-do manager, and skill manager.
- The dialog supports rendering using Mermaid charts.
- Hover over a skill or autocomplete suggestion in the desktop message box, or highlight it with the arrow keys, to see its full description. Drag queued messages to reorder them.

## New features

- Both the desktop interface and Cli allow users to select the Shell to be used when executing commands in the settings interface.
- On the Windows desktop, when users use PowerShell, dynamic sandboxing and file deletion/recuperation functions are supported. Once these functions are enabled, files deleted by the agent will be automatically sent to the recycle bin.
- The MCP and skill registry have been decoupled into independent plugins. The plugin system now includes a new "Appearance" feature, allowing users to customize the name, icon, and description text of OpenDesk through plugins.
- The task supports batch import and export capabilities.
- Integrates the built-in WPS Slides plugin, providing seven WPS scenario tools. Currently available only in the Windows version.
- The new message navigation feature in conversations allows for quick jumping to specific sections within long conversations.
- Messaging channels now offer a session-scoped “Always allow” choice. Approval lasts for the current session and does not carry over to other tasks. Permission prompts were also improved in both Weixin and Feishu.
- The main window in the Linux version supports rounded corners and custom-designed window shadows. This ensures a consistent experience compared to other system versions.
- In OpenHarmony terminals, the zsh interactive mode is preferred. Additionally, the system automatically filters out some meaningless error messages that are part of the shell integration.

## Other fixes

- Improved desktop rendering of long task histories, streaming of long Markdown responses, and automatic scrolling as new content arrives.
- The grep tool has been modified to perform streaming operations, thereby reducing memory usage when scanning large directories.
- Fixed focus conflicts when switching models and fixed changes to reasoning effort being ignored within a task.
- OpenDesk now resolves the reasoning budget at the start of each turn so the effort level stays consistent across iterations. DeepSeek-v4.1-flash no longer offers medium reasoning effort.
- Fixed the issue where information in the Cli status bar failed to update promptly.
- Fixed the issue where POSIX absolute paths were incorrectly resolved to disk letters during permission verification. Now, shell command paths are standardized before permission checks.
- Fixed the issue where the short name for the Windows file authorization button was displayed incorrectly.
- Embedding model checks now honor the configured timeout. If no embedding model is configured, OpenDesk leaves the semantic search tool unregistered.
- Reads performed during a memory review no longer increase a memory’s heat score. A new maintenance tool preserves that score and the memory’s identity when a review rewrites it.
- Tasks started by incoming channel messages stay in the background. Switching tasks no longer forces the window to the foreground.
- Fixed the issue where the file preview functionality is lost after switching between the settings page and the sidebar.
- Fixed the issue where the right-click menu in the sidebar sometimes disappeared unexpectedly.
- Fixed the issue where the path completion function incorrectly associated itself with the global workspace.
- Fixed incorrect viewport height in picture-in-picture mode. Browser URL changes are now reported even when no screenshot is requested.
- Fixed the issue where the CLI export task crashed during execution. Now, the export path supports the `~` symbol.
- This feature automatically corrects parameters when some new models attempt to use tools within Skills, thereby avoiding the issue of missing tool names during operations.
- Task-related information is no longer recorded in the system logs, ensuring that sensitive information does not get leaked.
- Fixed the issue where the ignore button for the pop-up window related to the malicious skill in the security gateway was not responding.
- Ensures uniqueness of names for model service providers. When a provider is renamed, the associated models are also updated accordingly.
- Fixed the issues on HarmonyOS PCs where the output content was too long, causing the interface to freeze, and where the output information consumed a large amount of memory, leading to application crashes.
- Fixed the left sidebar repeatedly collapsing while a task controlled a browser, including an external browser.
- Fixed the issue where switching between preview mode and normal mode when opening the browser sometimes causes the right-side sidebar to expand unexpectedly.
- Fixed direct file previews failing while the left sidebar was expanded.
- Fixed the issue where the entire page was filled with HTML cards, resulting in the application interface being replaced completely.
- Fixed the issue where the feedback button in the lower left corner always displays a red dot, and the text “Feedback” cannot be hidden.
- Fixed the issue where permission pop-ups incorrectly reported when absolute paths contained `..`.
- Fixed the issue where paths in Windows permission dialogs were interpreted as URLs, resulting in Chinese characters being encoded as percent signs.
- Provides scripts for running and packaging applications based on the Kirin Linux platform.
- Fixed installing a new Windows desktop version over an existing older installation.
- Fixed the issue where file cards generated on Windows systems point to non-existent paths.
- Supports automatic updates for Windows desktop environments.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.7"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
