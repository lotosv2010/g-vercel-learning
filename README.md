# Next.js + Ollama 本地 AI 聊天应用

一个基于 Next.js 和本地 Ollama 的 AI 聊天应用，实现完全本地化的大语言模型对话功能。

## 功能特性

- 🤖 集成本地 Ollama 大语言模型
- 💬 实时流式对话体验
- 🎨 简洁直观的聊天界面
- ⚡ 基于 Next.js 14+ App Router
- 🔄 使用 Vercel AI SDK 处理流式响应
- 🔒 完全本地运行，保护数据隐私

## 技术栈

- **框架**: Next.js 16.2.1
- **UI**: React 19
- **AI SDK**: Vercel AI SDK (@ai-sdk/react)
- **AI Provider**: Ollama (ai-sdk-ollama)
- **语言**: TypeScript
- **包管理**: pnpm

## 前置要求

- Node.js 18.x 或更高版本
- pnpm（推荐）或 npm
- 本地已安装 Ollama
- 至少 8GB RAM（运行 7B 模型）

## 快速开始

### 1. 安装 Ollama

访问 [Ollama 官网](https://ollama.com) 下载并安装 Ollama。

安装完成后，拉取一个模型：

```bash
# 推荐的中文模型
ollama pull qwen2.5:7b

# 或者其他模型
ollama pull llama3.2:3b
ollama pull deepseek-r1:7b
ollama pull gemma2:9b
```

### 2. 克隆项目

```bash
git clone <your-repo-url>
cd g-vercel-learning
```

### 3. 安装依赖

```bash
pnpm install
# 或
npm install
```

### 4. 配置环境变量

创建 `.env` 文件：

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置 Ollama 连接信息：

```env
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=qwen2.5:7b
```

### 5. 启动开发服务器

```bash
pnpm dev
# 或
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 开始使用。

## 配置说明

### 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `OLLAMA_BASE_URL` | Ollama 服务地址 | `http://127.0.0.1:11434` |
| `OLLAMA_MODEL` | 使用的模型名称 | `qwen3:0.6b` |

### 支持的模型

所有 Ollama 支持的模型都可以使用，以下是推荐模型：

| 模型 | 大小 | 特点 | 推荐用途 |
|------|------|------|----------|
| `qwen2.5:7b` | 7B | 高性能中文模型，推理能力强 | 通用对话 |
| `llama3.2:3b` | 3B | 轻量级，速度快 | 资源受限环境 |
| `deepseek-r1:7b` | 7B | 推理能力突出 | 复杂问题求解 |
| `gemma2:9b` | 9B | Google 开源，性能均衡 | 通用对话 |

查看所有可用模型：
```bash
ollama list
```

## 项目结构

```
.
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # AI 聊天 API 路由
│   ├── layout.tsx                # 根布局
│   └── page.tsx                  # 主页面（聊天界面）
├── .env                          # 环境变量配置
├── .gitignore
├── next.config.js                # Next.js 配置
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json                 # TypeScript 配置
└── README.md
```

## 核心实现

### API 路由 (`app/api/chat/route.ts`)

使用 Vercel AI SDK 的 `streamText` 函数与 Ollama 通信：

```typescript
import { streamText } from 'ai';
import { createOllama } from 'ai-sdk-ollama';

const ollama = createOllama({
  baseURL: process.env.OLLAMA_BASE_URL,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: ollama(process.env.OLLAMA_MODEL),
    messages,
  });

  return result.toUIMessageStreamResponse();
}
```

### 前端界面 (`app/page.tsx`)

使用 `@ai-sdk/react` 的 `useChat` Hook：

```typescript
import { useChat } from '@ai-sdk/react';

const { messages, sendMessage, status } = useChat({
  transport: new DefaultChatTransport({ api: '/api/chat' }),
});
```

## 开发命令

```bash
# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint
```

## 常见问题

### 1. 无法连接到 Ollama

确保 Ollama 服务正在运行：
```bash
ollama serve
```

### 2. 模型未找到

确保已拉取模型：
```bash
ollama list
ollama pull <model-name>
```

### 3. 响应速度慢

- 尝试使用更小的模型（如 3B 而非 7B）
- 确保有足够的 RAM 和 CPU 资源
- 考虑使用 GPU 加速（如果支持）

## 部署

该应用可以部署到任何支持 Node.js 的平台：

- Vercel
- Netlify
- 自托管服务器

**注意**: 部署时需要确保服务器能访问 Ollama 服务，或在同一网络环境中运行 Ollama。

## 贡献

欢迎提交 Issue 和 Pull Request。

## 许可证

MIT
