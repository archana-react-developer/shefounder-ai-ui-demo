import type { FC } from "react";
import type { ChatMessage } from "../types";

interface Props {
  message: ChatMessage;
}

export const MessageBubble: FC<Props> = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm whitespace-pre-line ${
          isUser
            ? "bg-emerald-500 text-slate-900 rounded-br-sm"
            : "bg-slate-800 text-slate-50 rounded-bl-sm"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
};
