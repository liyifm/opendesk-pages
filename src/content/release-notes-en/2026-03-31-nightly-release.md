---
title: "Background shell commands and isolated skill environments"
---

# Nightly build · 2026-03-31

## New features

- Built-in shells such as Bash, Zsh, and PowerShell support asynchronous execution. After the configured timeout, a command moves to the background. The agent can inspect its state and decide whether to keep it running or stop it.
- Skills can load their own variables from .env. OpenDesk isolates skill context and environment variables across tasks to reduce the risk of information leaking between them.

## Improvements and fixes

- Fixed incorrect output from `-v` and `--version`.
