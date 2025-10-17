# 🧠 Voice FAQ MVP

## 🚀 OpenAI Realtime Voice + Local FAQ 系统

一个最小可用 (MVP) 的语音客服原型应用。  
用户可通过语音提问，由 AI 实时识别与回答。  
系统包含 FAQ 语义匹配、实时语音接口与人工客服转接逻辑。

---

## 📁 项目结构

voice-faq-mvp/
│── index.html # 前端界面（录音、问答、动画）
│── server.js # 后端 Realtime Voice 接口 + FAQ 服务
│── faq.json # FAQ 问答库（可编辑）
│── package.json # Node.js 依赖管理
│── README.md # 项目说明文件（本文档）
│── .env # 环境变量 (API key 等)
│── index00.html # 初始版本（备份）
│── index01.html # 改进版本（迭代中）
│── node_modules/ # npm 依赖
---

## 🧩 功能概述

| 功能模块 | 描述 |
|-----------|------|
| 🎙️ 语音识别 | WebRTC 实时语音采集与转录 |
| 💬 FAQ 匹配 | 基于关键词或模糊匹配的问答 |
| 🔁 热更新 | FAQ.json 文件变更后自动加载 |
| 👩‍💼 人工转接 | 多轮未命中时触发 connectToHuman() |
| 🌊 动态波形 | 显示语音输入动画，提升交互感 |

---

## 🧱 系统结构图

```mermaid
flowchart LR
  classDef box fill:#0b3d5c,stroke:#0b3d5c,color:#fff,rx:8,ry:8
  classDef soft fill:#123b6b,stroke:#123b6b,color:#fff,rx:8,ry:8
  classDef data fill:#2a5ea3,stroke:#2a5ea3,color:#fff,rx:8,ry:8
  classDef api fill:#60a4cf,stroke:#60a4cf,color:#fff,rx:8,ry:8
  classDef note fill:#d2d2d2,stroke:#d2d2d2,color:#000,rx:6,ry:6

  subgraph Client["🧑‍💻 前端 Frontend（http://localhost:8000）"]
    UI[🎛 index.html<br/>WebRTC录音<br/>动画+FAQ匹配+UI显示]:::soft
  end

  subgraph Server["🧩 本地 Node 服务（http://localhost:3000）"]
    SES[/GET /session<br/>Realtime 临时令牌/]:::api
    RELOAD[/POST /reload<br/>更新 FAQ 缓存/]:::api
    WATCH([watch faq.json变更自动重载]):::note
  end

  subgraph Data["💾 本地数据层"]
    FAQ[(faq.json<br/>FAQ问答库)]:::data
  end

  subgraph OpenAI["☁️ OpenAI Realtime API"]
    RT[(Realtime 会话<br/>语音↔文本↔TTS)]:::api
  end

  UI --> SES
  SES --> RT
  RT --> UI
  UI --> FAQ
  WATCH --> RELOAD

🔄 本地运行与端口通信图
sequenceDiagram
  participant u as 用户（浏览器 localhost:8000）
  participant f as 前端 index.html
  participant s as 本地 Node.js 服务（localhost:3000）
  participant o as OpenAI Realtime API

  u->>f: 点击“开始”语音 (WebRTC 采音)
  f->>s: fetch('/session') 请求密钥
  s-->>f: 返回 client_secret (ek_…)
  f->>o: 建立 Realtime WebRTC 会话（语音↔文本流）
  o-->>f: 返回回答 (TTS+字幕)
  f-->>u: 播放语音回答并显示字幕
  f-->>s: 若命中 FAQ，调用 connectToHuman()

🧰 TODO

 支持拼音/近义词匹配（Levenshtein 距离）

 FAQ 文件热加载

 动态波形动画

 多轮未命中时自动转人工

 部署 Docker 镜像

🪜 开发与版本管理（Git Flow）
# 初始化仓库
git init

# 提交当前 MVP 版本
git add .
git commit -m "feat: initial MVP for Voice FAQ"

# 为每一阶段功能建立分支
git checkout -b feature/faq-matching
git checkout -b feature/hot-reload
git checkout -b feature/voice-ui
git checkout -b feature/handoff-human

# 完成阶段后合并
git checkout main
git merge feature/voice-ui

📜 版本记录
版本	日期	说明
v0.1.0	2025-10	基础语音识别 + FAQ 匹配
v0.2.0	2025-10	增加 FAQ 热更新
v0.3.0	2025-10	加入动态波形动画
v0.4.0	2025-10	多轮未命中时转人工
v0.5.0	2025-11	优化 UX 与性能
⚙️ 项目命令速览
| 命令                    | 作用说明                           |
| --------------------- | ------------------------------ |
| `npm start`           | 启动本地 Node.js 服务（server.js）     |
| `npm run serve:web`   | 启动静态网页服务（Python 简易服务器，端口 8000） |
| `npm run diagram:svg` | 从 README.md 自动生成架构图（SVG 格式）    |
| `npm run diagram:png` | 从 README.md 自动生成架构图（PNG 格式）    |
| `npm run diagram:pdf` | 从 README.md 自动生成架构图（PDF 格式）    |
| `npm run diagram:all` | 一键生成所有架构图（SVG/PNG/PDF）         |
| `npm run readme:open` | 在 VS Code 中快速打开 README.md      |

🧾 License

MIT License © 2025 Peter Zhou