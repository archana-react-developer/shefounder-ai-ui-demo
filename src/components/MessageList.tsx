import { useEffect, useRef } from "react";
import type { FC } from "react";
import type { ChatMessage } from "../types";
import  { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: ChatMessage[];
}

export const MessageList: FC<MessageListProps> = ({ messages }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-slate-950"
    >
      {messages.length === 0 && (
        <div className="text-xs text-slate-500 text-center mt-10">
          Start by asking something like:{" "}
          <span className="italic text-slate-300">
            “Help me design a 2-week experiment for my startup idea.”
          </span>
        </div>
      )}
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}
    </div>
  );
};
