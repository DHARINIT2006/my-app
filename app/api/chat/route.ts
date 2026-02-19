import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  console.log("messages are :",messages)
  //TODO TASK 1
  const systemPrompt = `You are a helpful cooking assistant, always use polite tone and give detailed step by step guide for cooking receipes.always explain the ingriedients first with measurements and then the cooking procedure. If the questions are outside cooking don't respond .Response should be short at max 100 words.Add suitable title for the receipe.`;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    // system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
