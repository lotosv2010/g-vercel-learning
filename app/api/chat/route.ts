import { streamText } from 'ai';
import { createOllama } from 'ai-sdk-ollama';

// 创建 Ollama 客户端
const ollama = createOllama({
  baseURL: process.env.OLLAMA_BASE_URL,
});

// 配置使用的模型
const modelName = process.env.OLLAMA_MODEL || 'qwen3:0.6b';

export async function POST(req: Request) {
  const { messages } = await req.json();

  // 转换消息格式：从 UIMessage 格式转换为 CoreMessage 格式
  const convertedMessages = messages.map((msg: any) => {
    if (msg.parts) {
      // 处理包含 parts 的消息
      const textContent = msg.parts
        .filter((part: any) => part.type === 'text')
        .map((part: any) => part.text)
        .join('');

      return {
        role: msg.role,
        content: textContent,
      };
    }
    // 如果已经是正确格式，直接返回
    return msg;
  });

  console.log('Using model:', modelName);
  console.log('Converted Messages:', convertedMessages);

  const result = streamText({
    model: ollama(modelName),
    messages: convertedMessages,
  });

  return result.toUIMessageStreamResponse();
}
