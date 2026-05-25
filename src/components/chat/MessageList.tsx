"use client";

import { Message } from "ai";
import { cn } from "@/lib/utils";
import { Bot, Loader2 } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

// Maps internal tool names to human-readable labels
const TOOL_LABELS: Record<string, string> = {
  str_replace_editor: "Editing files",
  file_manager: "Managing files",
};

export function MessageList({ messages, isLoading }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-4 text-center">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 mb-4">
          <Bot className="h-6 w-6 text-neutral-500" />
        </div>
        <p className="text-neutral-800 font-medium text-base mb-1">Start a conversation</p>
        <p className="text-neutral-400 text-sm max-w-xs">Describe a React component or UI and I'll build it for you</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto px-4 py-6">
      <div className="space-y-5 w-full">
        {messages.map((message) => (
          <div
            key={message.id || message.content}
            className={cn(
              "flex gap-3",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {/* Bot avatar — only for assistant */}
            {message.role === "assistant" && (
              <div className="flex-shrink-0 mt-0.5">
                <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-neutral-500" />
                </div>
              </div>
            )}

            <div className={cn(
              "flex flex-col gap-1.5 max-w-[82%]",
              message.role === "user" ? "items-end" : "items-start"
            )}>
              {message.role === "user" ? (
                /* User: dark neutral pill */
                <div className="rounded-2xl rounded-tr-sm px-4 py-2.5 bg-neutral-900 text-white text-[14px] leading-relaxed">
                  {message.parts ? (
                    message.parts
                      .filter((p) => p.type === "text")
                      .map((p, i) => (
                        <span key={i} className="whitespace-pre-wrap">{(p as any).text}</span>
                      ))
                  ) : (
                    <span className="whitespace-pre-wrap">{message.content}</span>
                  )}
                </div>
              ) : (
                /* Assistant: borderless, text sits flush on white */
                <div className="text-neutral-800 text-[14px] leading-relaxed w-full">
                  {message.parts ? (
                    <>
                      {message.parts.map((part, partIndex) => {
                        switch (part.type) {
                          case "text":
                            return (
                              <MarkdownRenderer
                                key={partIndex}
                                content={(part as any).text}
                                className="prose-sm prose-neutral prose-p:text-neutral-700 prose-a:text-neutral-500 prose-strong:text-neutral-900"
                              />
                            );
                          case "reasoning":
                            return (
                              <div key={partIndex} className="mt-2 pl-3 border-l-2 border-neutral-200">
                                <span className="text-[11px] font-medium text-neutral-400 uppercase tracking-wide block mb-0.5">Reasoning</span>
                                <span className="text-[13px] text-neutral-500">{(part as any).reasoning}</span>
                              </div>
                            );
                          case "tool-invocation": {
                            const tool = (part as any).toolInvocation;
                            const label = TOOL_LABELS[tool.toolName] ?? tool.toolName;
                            const isDone = tool.state === "result" && tool.result;
                            return (
                              <div key={partIndex} className="inline-flex items-center gap-1.5 mt-1 text-[11px] text-neutral-400">
                                {isDone ? (
                                  <span className="text-emerald-500 font-medium">✓</span>
                                ) : (
                                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 animate-pulse inline-block" />
                                )}
                                <span>{label}</span>
                              </div>
                            );
                          }
                          case "step-start":
                            return partIndex > 0 ? <div key={partIndex} className="my-3" /> : null;
                          default:
                            return null;
                        }
                      })}
                      {isLoading &&
                        message.role === "assistant" &&
                        messages.indexOf(message) === messages.length - 1 && (
                          <div className="flex items-center gap-1.5 mt-2 text-neutral-400">
                            <Loader2 className="h-3 w-3 animate-spin" />
                            <span className="text-[12px]">Generating…</span>
                          </div>
                        )}
                    </>
                  ) : message.content ? (
                    <MarkdownRenderer
                      content={message.content}
                      className="prose-sm prose-neutral prose-p:text-neutral-700 prose-a:text-neutral-500 prose-strong:text-neutral-900"
                    />
                  ) : isLoading && messages.indexOf(message) === messages.length - 1 ? (
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span className="text-[12px]">Generating…</span>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}