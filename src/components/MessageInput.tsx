import type { FC, FormEvent} from "react";
import  { useState } from "react";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export const MessageInput: FC<Props> = ({ onSend, disabled }) => {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-800 bg-slate-900 px-3 py-2"
    >
      <div className="flex items-center gap-2">
        <textarea
          rows={1}
          className="flex-1 resize-none rounded-xl bg-slate-900 text-sm px-3 py-2 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-400"
          placeholder="Ask the SheFounder AI agent…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled}
          className="rounded-xl px-3 text-black py-2 text-sm font-medium border border-emerald-500 disabled:opacity-50 hover:bg-emerald-500 hover:text-slate-900 transition"
        >
          Send
        </button>
      </div>
    </form>
  );
};
