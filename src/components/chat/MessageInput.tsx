"use client";

import { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";

interface MessageInputProps {
  input: string;
  handleInputChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export function MessageInput({
  input,
  handleInputChange,
  handleSubmit,
  isLoading,
}: MessageInputProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const form = e.currentTarget.form;
      if (form) form.requestSubmit();
    }
  };

  // Auto-grow the textarea as content changes
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
    handleInputChange(e);
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 pb-4">
      <div className="relative rounded-2xl border border-neutral-200 bg-white shadow-md overflow-hidden">
        <textarea
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Describe the React component you want to create…"
          disabled={isLoading}
          rows={1}
          className="w-full max-h-[120px] pl-4 pr-12 py-3 bg-transparent text-neutral-900 resize-none focus:outline-none placeholder:text-neutral-400 text-[14px] leading-relaxed"
        />
        <button
          type="submit"
          disabled={isLoading || !input?.trim()}
          className="absolute right-2.5 bottom-2 p-1.5 rounded-lg bg-neutral-900 disabled:bg-neutral-200 transition-colors"
        >
          <ArrowUp className="h-3.5 w-3.5 text-white" />
        </button>
      </div>
      <p className="mt-1.5 text-center text-[11px] text-neutral-400">
        ↵ send &middot; ⇧↵ newline
      </p>
    </form>
  );
}