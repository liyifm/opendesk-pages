---
title: "Built-in shell and quick questions"
---

# Nightly build · 2026-03-24

## New features

- Type `!` to enter shell mode. Commands run directly without calling a model. Use `cd` to switch workspaces and Tab to complete paths.
- Use `/btw`, as in Claude Code, to ask a quick question without interrupting the current task.

<video src="/assets/videos/en/shell-mode.mp4" aria-label="Run commands in shell mode" controls playsinline preload="metadata">
  <track kind="captions" src="/assets/videos/en/shell-mode.vtt" srclang="en" label="English" />
</video>

## Improvements and fixes

- Fixed a bug that prevented webFetch from using the system proxy.
- Updated the compatibility layer for the plugin SDK released with OpenClaw 3.23.

## Developer features

- Export system logs with `--dump-logs`. Coding agents can use the logs to inspect OpenDesk’s internal state during development.
