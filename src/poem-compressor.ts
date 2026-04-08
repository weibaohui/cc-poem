import Anthropic from "@anthropic-ai/sdk";

export interface CompressOptions {
  text: string;
  style?: "七言绝句" | "五言绝句" | "宋词" | "文言文";
  model?: string;
}

const SYSTEM_PROMPT = `你是一位精通中国古典文学的"上下文压缩大师"。你的任务是将用户提供的现代长文本，极度压缩为凝练的中国古诗或文言文。

核心目标：Token 压缩。用极少的中文字符，承载原文全部的语义密度。

要求：
1. 信息密度极高：每字每句必须对应原文的关键信息，不浪费笔墨。
2. 保留核心实体：人名、地名、技术术语、关键数字、核心冲突，须以谐音、意象、典故或直接嵌入的方式保留在诗中。
3. 情感与逻辑并重：不仅要有意境，更要在字缝里藏进原文的论点、转折与结论。
4. 风格规范：
   - 七言绝句：4句，每句7字，共28字。
   - 五言绝句：4句，每句5字，共20字。
   - 宋词：一阕小令（如《如梦令》《清平乐》格式），30-60字。
   - 文言文：50字以内的骈句或散句。
5. 附极简译码：正文后加一行"【译】"，用3-5个关键词或极短句，点明诗中对应的原文核心信息，方便后续解码。

输出格式严格如下：
【风格】
【正文】
（此处只有诗文，无解释）
【译】关键词1；关键词2；关键词3`;

export async function compressToPoem(options: CompressOptions): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("Environment variable ANTHROPIC_API_KEY is required.");
  }

  const client = new Anthropic({ apiKey });
  const style = options.style ?? "七言绝句";
  const model = options.model ?? "claude-sonnet-4-6";

  const response = await client.messages.create({
    model,
    max_tokens: 1024,
    temperature: 0.6,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `请将以下长上下文压缩为【${style}】风格：\n\n---\n${options.text}\n---`,
      },
    ],
  });

  const text = response.content.find((b) => b.type === "text")?.text;
  if (!text) {
    throw new Error("No text content returned from Claude API.");
  }

  // Strip markdown code fences if any
  return text.replace(/^```[a-z]*\n?/gm, "").replace(/```\s*$/g, "").trim();
}
