import { useState } from "react";
import { callAiAgent } from "../api/mockAgentClient";
import type { AgentTask, AgentSummary, ChatMessage } from "../types";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [tasks, setTasks] = useState<AgentTask[]>([]);
  const [summaries, setSummaries] = useState<AgentSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendMessage(text: string) {
    if (!text || isLoading) return;

    const now = new Date().toISOString();
    const userMsg: ChatMessage = {
      id: `user-${now}`,
      role: "user",
      content: text,
      createdAt: now,
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const resp = await callAiAgent(newHistory, text);
      setMessages(prev => [...prev, ...resp.messages]);
      setTasks(resp.tasks);
      setSummaries(resp.summaries);
    } catch (err) {
      setError("AI Agent Error");
    } finally {
      setIsLoading(false);
    }
  }

  return { messages, tasks, summaries, isLoading, error, sendMessage };
}
