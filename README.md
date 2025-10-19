# 🎙️ Voice FAQ MVP  

> 🚀 基于 **OpenAI Realtime Voice API** + 本地 **FAQ** 数据库的语音问答系统 MVP。  
> 用户可以通过语音提问常见问题，系统自动匹配本地 **FAQ** 并调用 OpenAI 实时语音回复。  

[![](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org)
[![](https://img.shields.io/badge/OpenAI-Realtime_API-orange.svg)](https://platform.openai.com/docs/guides/realtime)


---

## 🚀 功能简介

- 🎤 实时语音输入（麦克风 → OpenAI Realtime API）  
- 💬 本地 FAQ 文件匹配 (`faq.json`)  
- ☁️ 在线 AI 回复（调用 OpenAI 实时语音模型）  
- 🔊 语音输出（TTS 播放）  
- 🌐 内置静态页面 (`index.html`) + Node.js 服务 (`server.js`)  
- 🧩 支持 Mermaid 自动生成系统架构图  

---

## 🧱 系统结构图

```mermaid
flowchart LR
  classDef box fill:#0b3d5c,stroke:#0b3d5c,color:#fff,rx:8,ry:8
  classDef soft fill:#123b6b,stroke:#123b6b,color:#fff,rx:8,ry:8
  classDef api fill:#20a5e3,stroke:#20a5e3,color:#fff,rx:8,ry:8
  classDef data fill:#d2d2d2,stroke:#d2d2d2,color:#000,rx:6,ry:6

  subgraph Client["🎧 前端 Frontend (http://localhost:8000)"]
    UI[index.html<br/>WebRTC录音 → FAQ匹配 → 动画显示]:::soft
  end

  subgraph Server["🧠 本地 Node 服务 (http://localhost:3000)"]
    SES[GET /session<br/>Realtime 编解码]:::api
    RELOAD[POST /reload<br/>更新 FAQ 缓存]:::api
    WATCH[watch faq.json<br/>更新自动重载]:::box
  end

  subgraph Data["💾 本地数据层"]
    FAQ[(faq.json<br/>问答数据)]:::data
  end

  subgraph OpenAI["☁️ OpenAI Realtime API"]
    RT[(Realtime 会话<br/>语音↔文本↔TTS)]:::api
  end

  UI --> SES
  SES --> RT
  RT --> UI
  UI --> FAQ
  WATCH --> RELOAD
  
  🔄 系统交互流程图
  sequenceDiagram
    participant User as 👤 用户
    participant Frontend as 🎧 前端 (index.html)
    participant Server as 🧠 Node 服务
    participant OpenAI as ☁️ OpenAI API
    participant FAQ as 💾 本地 FAQ

    User->>Frontend: 开始语音输入
    Frontend->>Server: 上传音频片段
    Server->>FAQ: 本地关键词匹配
    alt 匹配成功
      FAQ-->>Server: 返回本地答案
      Server-->>Frontend: 文本 + 语音输出
    else 无匹配
      Server->>OpenAI: 请求 Realtime API
      OpenAI-->>Server: 回复文本 + 音频流
      Server-->>Frontend: 推送 AI 回复
    end
  Frontend-->>User: 播放语音并显示字幕

  🧰 主要文件结构
  voice-faq-mvp/
  │
  ├── index.html          # 前端页面（含语音录制与显示）
  ├── server.js           # Node 后端（Express 服务）
  ├── faq.json            # 本地 FAQ 数据
  ├── README.md           # 说明文档（本文件）
  ├── package.json        # NPM 配置与脚本
  ├── docs/               # Mermaid 输出目录
  └── test.md/svg         # 示例与调试文件


### 📊 生成系统结构图
运行以下命令，将 README.md 中的 Mermaid 图表导出为 SVG：
```bash
npm run diagram:svg


⚙️ NPM 脚本命令

  命令                   功能说明
  npm start             启动本地 Node 服务器
  npm run serve:web     启动静态网页（Python 本地服务）
  npm run diagram:svg   从 README.md 生成系统架构图 (SVG)
  npm run diagram:png   生成 PNG 格式图
  npm run diagram:pdf   生成 PDF 格式图
  npm run diagram:all   一次生成所有格式
  npm run clean         清理 docs 文件夹下旧图表

🧩 环境依赖
	•	Node.js ≥ 18
	•	Python ≥ 3.8
	•	已安装 Mermaid CLI：

npm install -g @mermaid-js/mermaid-cli

🪄 快速启动
# 安装依赖
npm install

# 启动 Node 服务器
npm start

# 启动静态网页
npm run serve:web

浏览器打开
👉 http://localhost:8000

🧠 作者信息
---

### 📄 License
MIT © 2025 **Peter Zhou**  
🔗 [GitHub Profile](https://github.com/peterzhou)


