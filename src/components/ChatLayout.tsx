import type { FC } from "react";
import type { ChatMessage, AgentTask, AgentSummary } from "../types";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { SummaryPanel } from "./SummaryPanel";

interface Props {
  messages: ChatMessage[];
  tasks: AgentTask[];
  summaries: AgentSummary[];
  isLoading: boolean;
  error: string | null;
  onSend: (text: string) => void;
}

export const ChatLayout: FC<Props> = ({
  messages,
  tasks,
  summaries,
  isLoading,
  error,
  onSend,
}) => {
  return (
    <div className="flex h-screen text-slate-50 bg-slate-950">
      <div className="flex flex-col flex-1 border-r border-slate-800">
        <header className="px-4 py-3 border-b border-slate-800">
          <h1 className="text-lg font-semibold">SheFounder AI Agent</h1>
        </header>

        <MessageList messages={messages} />

        {error && (
          <div className="text-red-400 text-xs px-4 py-2">{error}</div>
        )}

        <MessageInput onSend={onSend} disabled={isLoading} />
      </div>

      <SummaryPanel tasks={tasks} summaries={summaries} />
    </div>
  );
};
