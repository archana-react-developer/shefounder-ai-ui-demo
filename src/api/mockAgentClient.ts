import { type AgentResponse, type ChatMessage } from "../types";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callAiAgent(
  _history: ChatMessage[],
  userMessage: string
): Promise<AgentResponse> {
  await delay(800);

  const now = new Date().toISOString();

  const assistantMessage: ChatMessage = {
    id: `assistant-${now}`,
    role: "assistant",
    createdAt: now,
    content:
      `Here’s a structured plan based on: "${userMessage}".\n\n` +
      `1. Clarify your target user.\n2. Define success metrics.\n3. Create a 2-week validation experiment.`,
  };

  return {
    messages: [assistantMessage],
    tasks: [
      { id: "t1", title: "Define ideal customer segment", status: "todo" },
      { id: "t2", title: "List top 3 problems users face", status: "in_progress" },
      { id: "t3", title: "Design validation experiment", status: "todo" }
    ],
    summaries: [
      {
        id: "s1",
        title: "AI Insight",
        insight:
          "Focus your niche to 1–2 personas instead of trying to target everyone immediately.",
      },
    ],
  };
}
