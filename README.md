
# 人生 K 线图（RSKX）

> 用时间序列，呈现人生起伏  
> A life trend visualization inspired by Eastern metaphysical systems

**人生 K 线图（RSKX）** 是一个基于中国传统命理体系（四柱八字、五行、生克、大运、流年）并结合 AI 推演能力的趋势分析项目，用于将人生运势抽象为**可量化、可视化的时间序列（K 线图）**。

本项目并非宗教或迷信工具，而是一个**文化启发式的人生趋势分析与可视化实验**，适用于个人探索、长期趋势观察与内容创作。

---

## ✨ 核心特性

- 📈 **人生 K 线图**
  - 从出生起，按时间维度生成连续的人生趋势曲线
  - 支持关键节点标注（转运、阶段波动等）

- 🧠 **AI 驱动推演**
  - 基于大模型进行命理结构分析与趋势建模
  - 输出结构化、可前端直接消费的数据

- 🀄 **东方命理体系**
  - 四柱八字（年 / 月 / 日 / 时）
  - 五行（金木水火土）平衡分析
  - 大运 / 流年叠加影响
  - 风水仅作为“趋吉避凶建议”，不做决定性判断

- 🧩 **工程化设计**
  - 严格 TypeScript 类型
  - Zod 数据校验
  - 适合二次开发与扩展

---

## 🛠 技术栈

- **Framework**：Next.js 16（App Router）
- **Language**：TypeScript
- **Styling**：Tailwind CSS（中国风 UI）
- **Validation**：Zod
- **Database**：Turso（libSQL）
- **AI Provider**：可配置（OpenAI / GLM / 兼容 API）

---

## 🚀 快速开始

```bash
git clone https://github.com/miniboxs/rskx.git

cd rskx

pnpm install
pnpm run dev
````

启动后访问：

```
http://localhost:5173
```

---

## 🔐 环境变量配置

在项目根目录创建 `.env.local` 文件：

```env
# AI 接口配置
AI_API_KEY=csk-4kxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx5f
AI_BASE_URL=https://api.xxxxx.ai/v1
AI_MODEL_NAME=zai-glm-4.6

# 数据库（Turso / libSQL）
TURSO_DATABASE_URL=libsql://xxxxxxxxxxxx.turso.io
TURSO_AUTH_TOKEN=eyJhbxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxvgu3AA

ADMIN_PASSWORD=xxxxxxxxx

NEXT_PUBLIC_APP_URL=https://xxxxxxxxx.com
```