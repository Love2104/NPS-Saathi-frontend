"use client";

import { Bot, User } from "lucide-react";

interface ChatMessageProps {
    role: "user" | "assistant";
    content: string;
    isLoading?: boolean;
}

export default function ChatMessage({
    role,
    content,
    isLoading,
}: ChatMessageProps) {
    const isUser = role === "user";

    return (
        <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
            {/* Avatar */}
            <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isUser ? "bg-slate-800" : "bg-blue-600"
                    }`}
            >
                {isUser ? (
                    <User className="w-4 h-4 text-white" />
                ) : (
                    <Bot className="w-4 h-4 text-white" />
                )}
            </div>

            {/* Message bubble */}
            <div
                className={`max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed ${isUser
                        ? "bg-slate-800 text-white"
                        : "bg-slate-50 border border-slate-200 text-slate-700"
                    }`}
            >
                {isLoading ? (
                    <div className="flex items-center gap-1.5 py-1">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                    </div>
                ) : (
                    <div className="whitespace-pre-wrap">{content}</div>
                )}
            </div>
        </div>
    );
}
