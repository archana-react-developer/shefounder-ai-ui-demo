export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
}

export interface AgentTask {
  id: string;
  title: string;
  status: "todo" | "in_progress" | "done";
}

export interface AgentSummary {
  id: string;
  title: string;
  insight: string;
}

export interface AgentResponse {
  messages: ChatMessage[];
  tasks: AgentTask[];
  summaries: AgentSummary[];
}
