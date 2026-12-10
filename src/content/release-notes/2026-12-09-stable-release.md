---
title: "OpenDesk 0.4.3：支持 Responses 协议，侧边栏样式化简，文件系统性能优化"
date: "2026-12-09T12:00:00+08:00"
category: "stable-release"
version: "0.4.3"
downloads:
  cli: "npm install -g \"@bitclub.ai/opendesk-cli@0.4.3\""
  windows:
    x86:
      url: "https://gitcode.com/openharmony-robot/OpenDesk/releases/download/v0.4.3/opendesk-win-x86-0.4.3.exe"
      label: "Windows x86 安装包"
    arm64:
      url: "https://gitcode.com/openharmony-robot/OpenDesk/releases/download/v0.4.3/opendesk-win-arm64-0.4.3.exe"
      label: "Windows ARM64 安装包"
  harmonyos:
    url: "https://appgallery.huawei.com/app/detail?id=com.develop.opensource.ohpcd.opendesk&channelId=SHARE&source=appshare"
    label: "HarmonyOS 安装链接"
  macos:
    arm64:
      url: "https://gitcode.com/openharmony-robot/OpenDesk/releases/download/v0.4.3/opendesk-darwin-arm64-0.4.3.dmg"
      label: "macOS 安装包 (Apple 芯片)"
    x86:
      url: "https://gitcode.com/openharmony-robot/OpenDesk/releases/download/v0.4.3/opendesk-darwin-x86-0.4.3.dmg"
      label: "macOS 安装包 (Intel 芯片)"
  android:
    arm64:
      url: "https://gitcode.com/openharmony-robot/OpenDesk/releases/download/v0.4.3/opendesk-android-arm64-0.4.3.apk"
      label: "Android ARM64 安装包"
summary: "新增 Responses API 协议与 Google AI Studio 提供商，Gemini 的思维签名、思考强度与配额错误处理全面对齐官方接口; 插件可以关闭仓库设置与实验性功能等内置特性; 桌面端支持关闭自动下载、改为用户确认后安装; 侧边栏外观重做，置顶任务持久化保存，时间列宽度按语言自适应，滚动条与滚动动效统一; askUser、安全授权与计划审批共用可配置的交互超时; 并补全七套语言包的翻译与一批稳定性修复"
---

# OpenDesk 0.4.3 正式版本更新内容

## 主要更新

相对于 0.4.2 版本，在 0.4.3 版本中我们完成了以下更新:

## UI设计与用户体验优化

- 侧边栏外观重做，支持任务置顶，使用更简洁的列表风格;
- 在任务设置界面新增统一的交互超时设置：向用户提问、安全授权与计划审批等待用户响应的时长共用该配置，用户进行操作时会重新计时;
- 支持关闭自动下载：关闭后只在用户确认时下载与安装;

## 新功能

- 在配置模型提供方时支持 OpenAI Response 协议;
- 经典 OpenAI Compatible 协议添加方言模式支持，适配 Google AI Studio 提供商模板;
- 支持通过插件裁剪 OpenDesk 内置特性，并定制 GUI 的应用菜单;
- 编辑历史消息时保留草稿：切换离开后底部提示「这里有你的编辑草稿」，可以点击继续编辑，也可以直接取消编辑放弃草稿;
- 侧边栏的文件查看与浏览器预览新增全屏切换，进入全屏时左侧任务列表自动收起，退出时恢复原内容与列表;

## 其他问题修复

- 内置 browserboost 插件新增 GitCode 的 PR 与 issue 操作;
- 任务视图在用户提交提示词时提前启动，减少首个 token 前的等待;
- 个人中心的用量统计由 GUI 与 TUI 共用同一套计算，排行筛选改为「近 7 天」「近 30 天」;
- 补全七套内置语言包（德语、法语、印尼语、日语、韩语、俄语、土耳其语）的翻译，覆盖任务界面、工具历史、权限与计划审批、技能选择与预览、文件管理、浏览器、设置与快捷键、应用工作室、笔记、测评集、渠道状态与工具显示名，浏览器错误页与应用窗口标题也会跟随语言切换;
- 修复插件在 Windows 上从包含非 ASCII 字符的路径安装失败的问题;
- 复制目录改用跨平台实现，修复 Windows 原生递归复制在插件与技能安装、应用管理、回收站恢复等场景下的崩溃;
- 修复网页获取的解码与回退：正确识别页面字符集，站点返回错误页、读取超时时给出可操作的原因说明，并提示改用内置浏览器;
- 修复工具调用被拒绝后的反馈丢失：部分执行后再被拒绝的原因会随重试消息回传，不再静默丢弃;
- 修复子任务抓取失败，以及等待子任务时在子任务重启后取到上一轮过期结果的问题;
- 修复目标状态未完成却被判定为成功、侧边栏分组随之错误的问题;
- 修复 WSL 报错输出的编码探测，避免多字节内容显示为乱码;
- 修复 OpenAI 系列模型输出的公式被渲染成方框的问题;
- 修复路径渲染时斜杠位置错乱的问题;
- 修复选择工作空间时横向滚动卡顿的问题;
- 修复应用加载缺少超时保护的问题，并为文件扫描补充调度点，避免单个应用或扫描任务长时间占用主进程;
- 修复任务首次启动状态与任务视图历史同步在提示词提交时的竞态;
- 修复 TUI 与 GUI 用量数据口径不一致的问题，两边改为同一套统计;
- 统一滚动条宽度与样式（覆盖侧边栏、任务视图与预览面板），统一「滚动到底部」与「下一条消息」跳转的平滑动效;
- 新增任务搜索浮层的展开收起动效，收窄左侧导航的图标间距并调整置顶图标位置;
- 设置面板改为读取已保存的设置快照，避免插件裁剪实验特性后的临时状态被写回;
- 修复模型元数据查询在 `base_url` 以 `/` 结尾时拼接出非法路径、取不到上下文窗口与视觉支持信息的问题;
- 嵌入式 Office 的语言跟随 OpenDesk 当前语言，共享 PDF 阅读器升级到 GenOffice 0.3.12，并随 0.3.11 增加拉丁美洲西班牙语与罗马尼亚语;
- 调整界面缩放系数输入框的宽度，避免数值被挤压截断。

## 如何升级

对于 Cli 版本，请运行 `npm install -g "@bitclub.ai/opendesk-cli@0.4.3"` 即可将当前 opendesk 升级到最新的稳定版本，或者进入 opendesk 之后，输入 `/upgrade` 命令即可。桌面端可直接在 [这里](/download/) 下载。
