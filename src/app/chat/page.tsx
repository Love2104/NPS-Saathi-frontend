"use client";

import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Lightbulb } from "lucide-react";
import ChatMessage from "@/components/ChatMessage";
import CalculatorCard from "@/components/CalculatorCard";
import { useLanguage } from "@/context/LanguageContext";
import { sendChatMessage } from "@/lib/api";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
}

export default function ChatPage() {
    const { language, t } = useLanguage();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            content: t(
                "Hello! 👋 I'm NPS Saathi, your pension planning assistant. I can help you understand NPS, calculate your retirement corpus, and answer questions about tax benefits. What would you like to know?",
                "नमस्ते! 👋 मैं NPS साथी हूं, आपका पेंशन योजना सहायक। मैं NPS को समझने, रिटायरमेंट कोष की गणना करने और कर लाभ के बारे में सवालों के जवाब देने में आपकी मदद कर सकता हूं। आप क्या जानना चाहेंगे?"
            ),
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSend = async () => {
        const trimmed = input.trim();
        if (!trimmed || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: trimmed,
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const data = await sendChatMessage(trimmed, language);
            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: data.reply,
            };
            setMessages((prev) => [...prev, assistantMsg]);
        } catch {
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: t(
                    "Sorry, I couldn't process your request. Please make sure the backend server is running and try again.",
                    "क्षमा करें, मैं आपका अनुरोध संसाधित नहीं कर सका। कृपया सुनिश्चित करें कि बैकएंड सर्वर चल रहा है और पुनः प्रयास करें।"
                ),
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const quickQuestions = [
        { en: "What is NPS?", hi: "NPS क्या है?" },
        { en: "Tax benefits of NPS", hi: "NPS के कर लाभ" },
        { en: "Tier 1 vs Tier 2", hi: "टियर 1 बनाम टियर 2" },
        { en: "How to open NPS account?", hi: "NPS खाता कैसे खोलें?" },
    ];

    return (
        <div className="flex h-[calc(100vh-3.5rem)]">
            {/* Chat Panel */}
            <div className="flex-1 flex flex-col border-r border-slate-200">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.map((msg) => (
                        <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
                    ))}
                    {isLoading && (
                        <ChatMessage role="assistant" content="" isLoading={true} />
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick questions */}
                {messages.length <= 1 && (
                    <div className="px-6 pb-2">
                        <div className="flex flex-wrap gap-2">
                            {quickQuestions.map((q) => (
                                <button
                                    key={q.en}
                                    onClick={() => setInput(language === "en" ? q.en : q.hi)}
                                    className="text-xs px-3 py-1.5 border border-slate-200 rounded-full text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
                                >
                                    {language === "en" ? q.en : q.hi}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-slate-200">
                    <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-2 focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={t(
                                "Ask about NPS, tax benefits, or retirement planning...",
                                "NPS, कर लाभ, या सेवानिवृत्ति योजना के बारे में पूछें..."
                            )}
                            className="flex-1 text-sm outline-none placeholder:text-slate-400"
                            disabled={isLoading}
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-40"
                        >
                            <SendHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div className="w-80 overflow-y-auto p-4 space-y-4 hidden lg:block">
                <CalculatorCard />

                {/* Tips Card */}
                <div className="border border-slate-200 rounded-xl bg-white shadow-sm">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        <h3 className="text-sm font-semibold text-slate-800">
                            {t("Quick Tips", "त्वरित सुझाव")}
                        </h3>
                    </div>
                    <div className="p-4 space-y-3">
                        {[
                            t(
                                "Start investing early — even ₹1,000/month can make a huge difference over 30 years.",
                                "जल्दी निवेश शुरू करें — ₹1,000/माह भी 30 वर्षों में बहुत बड़ा अंतर ला सकता है।"
                            ),
                            t(
                                "NPS gives an extra ₹50,000 tax deduction under Section 80CCD(1B).",
                                "NPS धारा 80CCD(1B) के तहत ₹50,000 की अतिरिक्त कर छूट देता है।"
                            ),
                            t(
                                "You can choose your own fund manager and switch once a year.",
                                "आप अपने फंड मैनेजर का चयन कर सकते हैं और साल में एक बार बदल सकते हैं।"
                            ),
                        ].map((tip, i) => (
                            <p
                                key={i}
                                className="text-xs text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-200"
                            >
                                {tip}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
