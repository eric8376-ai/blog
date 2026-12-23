---
title: "WorkBuddy视频操作的几种模式"
description: "admin"
pubDate: 2026-12-23
draft: false
---

### 1、纯代码渲染

WorkBuddy 直接编写代码，一帧一帧地画出动画，然后用 FFmpeg 编码成 MP4 视频。

**典型场景**：知识类短视频、文字动画、卡点 MV。\
**核心工具**：FFmpeg、Python（Pillow）、HTML/HyperFrames 或 Remotion。


### 2、混合生成（静帧运镜 + AI 生视频）

当视频需要一些 AI 生成的画面时，就会用到这种“省钱”且高效的混合方法。WorkBuddy 会智能判断哪些镜头需要真实生成视频，哪些用静态图片“推拉”即可。


### 3、API 编排（WorkBuddy + 外部视频模型）

这正是你截图场景的延伸。WorkBuddy 本身不是视频模型，但它可以作为“总控”，通过 API 调用外部的视频生成模型（如 Seedance、Runway 等）来完成工作。

**典型场景**：需要高质量、复杂动态的 AI 视频。\
**核心工具**：WorkBuddy + 视频模型 API（如火山方舟 Seedance）
