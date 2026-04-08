# cc-poem

> A Claude Code MCP plugin that compresses long context into classical Chinese poetry — saving tokens with elegance.

**cc-poem** 是一个 Claude Code 的 MCP（Model Context Protocol）插件。它能把冗长的现代文本上下文，极度压缩为一首中国古诗、一段宋词，或一篇文言文。通过诗与文言文的凝练表达，将数千字的上下文压缩为 20–60 字，从而显著降低 token 消耗。

---

## Features

- **四种风格**：七言绝句、五言绝句、宋词小令、文言文
- **信息密度极高**：在极短的字数里保留原文的核心实体、情感与逻辑转折
- **自带译码**：每条输出都附有一行极简关键词译码，方便后续还原与引用
- **MCP 原生**：作为标准 MCP 服务器接入 Claude Code，随时调用

---

## Installation

```bash
# 1. Clone the repo
git clone https://github.com/weibaohui/cc-poem.git
cd cc-poem

# 2. Install dependencies
npm install

# 3. Build
npm run build
```

---

## Configuration

### 1. Environment Variable

你需要一个 Anthropic API Key（因为压缩本身需要调用 Claude API）：

```bash
export ANTHROPIC_API_KEY="sk-ant-api03-..."
```

### 2. Add to Claude Code

在 Claude Code 的设置中（`~/.claude/settings.json`），添加 MCP 服务器：

```json
{
  "mcpServers": {
    "cc-poem": {
      "command": "node",
      "args": ["/absolute/path/to/cc-poem/dist/index.js"],
      "env": {
        "ANTHROPIC_API_KEY": "sk-ant-api03-..."
      }
    }
  }
}
```

> **提示**：如果你愿意把 `ANTHROPIC_API_KEY` 放在 shell 环境变量里，也可以省略 `env` 字段。

### 3. Usage in Claude Code

配置完成后，你可以在对话中直接让 Claude 使用这个工具：

> "把上面这五千字的讨论压缩成七言绝句，节省 token。"

Claude 会自动调用 `compress_context_to_poem` 工具，并返回类似下面的结果：

```
【风格】七言绝句

【正文】
需求纷陈迷雾重，状态机转路由通。
文言廿八存全局，再启.context.自从容。

【译】需求多/状态机路由/古诗压缩/上下文恢复
```

---

## Tool: `compress_context_to_poem`

| 参数   | 类型   | 必填 | 说明                              |
| ------ | ------ | ---- | --------------------------------- |
| `text` | string | 是   | 需要压缩的长文本                  |
| `style`| string | 否   | `七言绝句` / `五言绝句` / `宋词` / `文言文`，默认 `七言绝句` |

---

## How It Works

1. 用户（或 Claude）提供一段长文本
2. 插件调用 Anthropic Claude API，并附上一段强 system prompt，要求模型担任"上下文压缩大师"
3. Claude 将原文极度压缩为目标风格的古典中文
4. 返回结果中包含`【正文】`和`【译】`两部分，兼顾诗意与可解码性

---

## Development

```bash
# 本地开发（无需 build）
npm run dev

# 重新构建
npm run build
```

---

## License

MIT
