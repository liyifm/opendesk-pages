---
title: "OpenDesk 0.3.10 – Quick screenshots, custom plugin marketplaces, and time-zone-aware scheduling"
summary: "Run downloadable benchmarks against a device and model. Set the time zone, model, and reasoning effort for each scheduled task. Schedule it for a date or a repeating interval. Adds a screenshot shortcut, startup at login, plugin marketplaces, and native slide generation, with fixes for compaction, sandboxing, and installers."
---

# OpenDesk 0.3.10 release notes

## Highlights

Compared to version 0.3.9, the following updates have been implemented in version 0.3.10:

## Interface and usability

- In the sidebar, drag to select multiple tasks and delete them together, or clear a group in one step. Favorite tasks are preserved.
- The user experience of touchscreens has been significantly improved. Now, users can drag the screen to adjust the position of panel divisions, and perform actions such as deleting tasks by swiping left.
- A new feature has been added for quick screenshot capturing. On HarmonyOS and Windows platforms, pressing Alt+Space allows users to select a screen area, and the captured screenshots are sent directly to the current task.
- Optimized the interactive effects of buttons such as message copying and resending in the dialog interface. This helps prevent accidental clicks from occurring.

## New features

- The new Benchmarks app and official benchmark marketplace let you run popular benchmarks on your choice of model and device, set concurrency, and follow progress in real time.
- There is a built-in official plugin market. In the future, collaborations with community partners and some official features will be available in the plugin market, enabling faster iteration.
- In the settings interface, a new "Channel Settings" section has been added. This section allows for the configuration of custom plugin market channels and benchmark suite download channels. Reference methods for creating custom channels are provided in the documentation.
- The scheduling functionality has been improved. Now, it’s possible to specify the time zone, model used, and reasoning intensity for each task. Additionally, three new triggering methods have been introduced: specifying a specific date, repeating at regular intervals, and using CRON tables for automation. This makes the system easier to use both by professionals and beginners alike.
- Optimized inbound strategies for channel messages. Supports three modes: fixed sessions, creating new conversations over time, and intelligent distribution.
- It supports automatic startup of OpenDesk upon system boot. By default, this feature is disabled. Users can enable it through the general settings, as indicated in the instructions. For the OpenHarmony platform, configuration must be done manually.

## Other fixes

- The skill center page has been optimized. The Cli skill center now includes a built-in skill view, allowing quick activation and deactivation using the space key. The skill management on the desktop interface supports batch enabling/disablement of skills.
- The network proxy settings for the email service have been optimized. Now, SMTP/IMAP/POP3 connections to the email service can be conducted through the configured proxy servers.
- OpenDesk asks you to acknowledge the privacy risk before enabling raw model response logging. Logging turns off on restart and excludes embedding requests to prevent excessively large logs from crashing the app.
- Fixed the issue where symbolic links in Windows dynamic sandbox mode caused damage to the target files.
- Optimized browser control. The use-browser skill has added a download tool, which is used to download web files.
- Fixed deadlocks when running Electron applications in the Linux sandbox and failures to create directories.
- The system’s judgment for optimizing installation packages has been improved. Now, Windows platforms are no longer allowed to install packages in Arm64 format.
- The OpenHarmony platform now uses the no-sandbox mode to run Electron applications.
- Fixed the issue where grep scans large directories leads to memory overflow. Also, fixed the problem of memory overflow during log stream processing.
- Optimized the output encoding of shell-based tools. Now, incremental encoding is used for transmission, thereby avoiding delays in processing long-length outputs. Additionally, issues related to occasional timeout errors during decoding have been fixed in certain environments.
- For long Markdown documents, a more secure fragment-based parsing strategy is adopted to prevent problematic Markdown sequences from causing the system to freeze.
- When a model’s context-window size is unknown, OpenDesk learns a safe token budget for compaction. Transient model errors no longer interrupt compaction.
- Optimized the format of the readFile return value. 
- Fixed the issue with incorrect pattern matching during the processing of glob tool file names.
- Fixed resending a message in Goal mode.
- Fixed task imports from quoted paths. An import now retries automatically if it encounters an index conflict.
- Changed “pi-tui” to an independent external dependency, to avoid issues with the terminal interface becoming unstable in Windows due to the lack of native libraries.
- Fixed the issue where session titles were not updated in the opencode client.
- Fixed issues related to Windows drive path recognition, interference between scan results, and abnormal states of multiple selection and right-click menu functions. The file name search mechanism has been improved, allowing for more accurate results through separate matching of file names.
- Fixed the issue where Markdown code blocks could not be automatically recognized during input, rendering, or pasting operations. Now, pasting or entering Markdown code blocks will be automatically converted into the correct format.
- The behavior of scheduled tasks created using the old format, which were based on UTC time, has been updated to display the time in the local time zone. Additionally, issues related to periodic scheduling and time zone alignment have been resolved.
- Integrated handling of various HTML escape sequences. Fixed issues related to the display of special characters.
- Fixed the potential path injection vulnerability when using Cli to open files.
- Errors while parsing Office documents no longer crash the interface.
- Fixed the issue with incorrect display of icons related to model visual capabilities. Also, resolved the problem where blank spaces appeared during the rendering of Markdown code blocks.
- Fixed the issue where the browser controller and CDP session were not properly released at the end of the task, which could lead to potential resource leaks.
- Fixed tasks failing to open from the home page and the task list highlighting the wrong task.
- The main interface can now respond to user requests before all applications finish initializing.

## How to upgrade

To update the CLI, run `npm install -g "@bitclub.ai/opendesk-cli@0.3.10"` in a terminal or enter `/upgrade` in OpenDesk. For Desktop, use the [downloads page](/en/download/).
