"use client";
import { useState, useRef, useEffect } from 'react';
import { VoiceInputButton } from './VoiceInputButton';
import { useSpeech } from '@/hooks/useSpeech';
import { MessageBubble } from './MessageBubble';
import { Send } from 'lucide-react';
import axios from 'axios';

export function AIChatWindow() {
    const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string, lang?: string }[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    const { isListening, speakingId, startListening, stopListening, speakResponse, stopSpeaking } = useSpeech((text) => {
        setInput(text);
        // Removed handleSend(text) - now it just sets the input and waits for the user to explicitly send it.
    });

    const isSpeaking = speakingId !== null;

    const handleSend = async (text: string = input) => {
        if (!text.trim()) return;
        setMessages(prev => [...prev, { role: 'user', text }]);
        setInput('');
        setLoading(true);
        stopSpeaking(); // stop any current speech when sending new message

        try {
            const { data } = await axios.post('http://localhost:5000/api/chat', { message: text });
            setMessages(prev => [...prev, { role: 'ai', text: data.reply, lang: data.languageCode }]);
        } catch (e) {
            console.error(e);
            setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I am having trouble connecting to the server. Please check your backend is running." }]);
        } finally {
            setLoading(false);
        }
    };

    const togglePlay = (index: number, text: string, lang?: string) => {
        if (speakingId === index.toString()) {
            stopSpeaking();
        } else {
            speakResponse(text, index.toString(), lang || 'hi-IN');
        }
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-950 relative transition-colors">
            {/* Header Area with Stop Voice button if speaking */}
            {isSpeaking && (
                <div className="absolute top-4 right-4 z-10">
                    <button
                        onClick={stopSpeaking}
                        className="flex items-center gap-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors shadow-sm border border-red-100 dark:border-red-900/20"
                    >
                        <div className="w-2 h-2 rounded-full bg-red-600 dark:bg-red-500 animate-pulse"></div>
                        Stop Voice
                    </button>
                </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center transition-colors">
                            <Send className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Start a conversation to learn about NPS</p>
                    </div>
                )}
                {messages.map((m, i) => (
                    <MessageBubble
                        key={i}
                        role={m.role}
                        text={m.text}
                        isPlaying={speakingId === i.toString()}
                        onPlay={m.role === 'ai' ? () => togglePlay(i, m.text, m.lang) : undefined}
                    />
                ))}
                {loading && (
                    <div className="flex w-full justify-start">
                        <div className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-3xl rounded-bl-sm px-5 py-4 text-[15px] flex items-center gap-2 border border-slate-100 dark:border-slate-800 transition-colors">
                            <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce"></div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors">
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full p-1 pl-2 pr-1 focus-within:border-slate-400 dark:focus-within:border-slate-500 focus-within:bg-white dark:focus-within:bg-slate-800 transition-all shadow-sm">
                    <VoiceInputButton isListening={isListening} onStart={startListening} onStop={stopListening} />
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about your pension in English or Hindi..."
                        className="flex-1 bg-transparent px-2 py-2 text-sm text-slate-900 dark:text-slate-50 outline-none transition-colors placeholder-slate-400 dark:placeholder-slate-500"
                    />
                    <button
                        onClick={() => handleSend(input)}
                        disabled={!input.trim()}
                        className={`p-2.5 rounded-full transition-all flex items-center justify-center ${input.trim()
                            ? 'bg-slate-900 dark:bg-indigo-600 text-white hover:bg-slate-800 dark:hover:bg-indigo-500 shadow-sm transform hover:scale-105 active:scale-95'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                            }`}
                    >
                        <Send className="w-4 h-4 ml-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
