#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { compressToPoem } from "./poem-compressor.js";

const server = new Server(
  {
    name: "cc-poem",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "compress_context_to_poem",
        description:
          "将冗长的现代文本上下文极度压缩为中国古诗或文言文。" +
          "支持七言绝句、五言绝句、宋词、文言文四种风格。" +
          "输出附带极简译码关键词，方便后续还原核心信息。" +
          "可将数千字上下文压缩为 20-60 字，显著节省 token。",
        inputSchema: {
          type: "object",
          properties: {
            text: {
              type: "string",
              description: "需要压缩的长文本上下文",
            },
            style: {
              type: "string",
              enum: ["七言绝句", "五言绝句", "宋词", "文言文"],
              description: "压缩后的文学风格，默认为七言绝句",
            },
          },
          required: ["text"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "compress_context_to_poem") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  const args = request.params.arguments as Record<string, unknown>;
  const text = typeof args.text === "string" ? args.text : "";
  const style =
    typeof args.style === "string"
      ? (args.style as "七言绝句" | "五言绝句" | "宋词" | "文言文")
      : "七言绝句";

  if (!text.trim()) {
    return {
      content: [
        {
          type: "text",
          text: "错误：text 参数不能为空。",
        },
      ],
      isError: true,
    };
  }

  try {
    const result = await compressToPoem({ text, style });
    return {
      content: [
        {
          type: "text",
          text: result,
        },
      ],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `压缩失败：${message}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("cc-poem MCP server error:", err);
  process.exit(1);
});
