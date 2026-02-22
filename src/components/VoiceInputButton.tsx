"use client";
import { Mic, Square } from 'lucide-react';
import { motion } from 'framer-motion';

export function VoiceInputButton({ isListening, onStart, onStop }: { isListening: boolean, onStart: () => void, onStop: () => void }) {
    return (
        <button
            onClick={isListening ? onStop : onStart}
            className={`p-3 rounded-full transition-colors flex items-center justify-center ${isListening ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
        >
            {isListening ? (
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                    <Square className="w-5 h-5 fill-current" />
                </motion.div>
            ) : (
                <Mic className="w-5 h-5" />
            )}
        </button>
    );
}
