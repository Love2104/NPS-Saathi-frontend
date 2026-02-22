"use client";
import { Volume2, Square } from 'lucide-react';

export function MessageBubble({ role, text, onPlay, isPlaying }: { role: 'user' | 'ai', text: string, onPlay?: () => void, isPlaying?: boolean }) {
    return (
        <div className={`flex w-full ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-3xl px-5 py-3.5 text-[15px] leading-relaxed group relative transition-colors shadow-sm ${role === 'user'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white rounded-br-sm'
                : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 rounded-bl-sm pr-12 border border-slate-100 dark:border-slate-800'
                }`}>
                {text}
                {role === 'ai' && onPlay && (
                    <button
                        onClick={onPlay}
                        className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-all ${isPlaying
                                ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30'
                                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                            }`}
                        title={isPlaying ? "Stop reading" : "Read aloud"}
                    >
                        {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                )}
            </div>
        </div>
    );
}
