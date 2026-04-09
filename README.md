# cc-poem

> 代码如诗，上下文亦可成文。
> 中华文明，博大精深；AI 时代，大放异彩。

**cc-poem** 是一个 Claude Code 上下文压缩插件。它将冗长的对话上下文压缩为凝练的文言文，以数十年华之积淀，书写千言之意蕴。

---

## 理念

上古之人，结绳记事，以简驭繁。
今有 AI，上下文中藏万象，亦可以文言驭之。

文言文，上下五千年文明之载体，言简意赅，博大精深。
今借此瑰宝，压缩上下文，以数十字叙千言之事，节省 token，亦传承文明。

---

## 功能特点

- **全自动压缩**：监听 `PreCompact` 事件，在上下文压缩前自动触发
- **直接使用 Claude Code 自身**：通过 Hook 的 `agent` 类型调用 Claude Code 自身进行压缩，无需额外 API Key
- **文言文表达**：统一使用文言文（50字以内），言简意赅，逻辑完备
- **信息密度极高**：数千字上下文压缩为 50 字以内
- **自带译码**：每条输出附带关键词译码，方便后续还原

---

## 工作原理

```
上下文过长 → PreCompact Hook 触发 →
调用 Claude Code 自身（agent 类型）压缩为文言文 → 注入压缩摘要到对话
```

---

## 安装

### 方式一：本地开发测试

```bash
# 使用 --plugin-dir 加载插件
claude --plugin-dir /path/to/cc-poem
```

### 方式二：安装到 Claude Code

在 `~/.claude/settings.json` 中添加插件路径：

```json
{
  "plugins": [
    "/path/to/cc-poem"
  ]
}
```

---

## 插件结构

```
cc-poem/
├── .claude-plugin/
│   └── plugin.json      # 插件清单
├── hooks/
│   └── hooks.json       # Hook 配置（监听 PreCompact，使用 agent 类型）
└── skills/
    └── compress/
        └── SKILL.md     # 压缩策略技能
```

---

## 压缩效果示例

输入：数千字的技术讨论、需求变更、代码逻辑推导

输出：
```
【风格】文言文

【正文】
需求变更，状态机重构乃急。路由派发之制，执令、候令、运转、完结四态。压缩存要，后视文言可复。

【译】需求变更；状态机；四态；压缩；可复
```

---

## 开发

```bash
# 重载插件（在 Claude Code 中）
/reload-plugins
```

---

## License

MIT
