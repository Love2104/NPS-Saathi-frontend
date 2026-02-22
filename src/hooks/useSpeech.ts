"use client";
import { useState, useRef, useCallback } from 'react';

export function useSpeech(onResult: (text: string) => void) {
    const [isListening, setIsListening] = useState(false);
    const [speakingId, setSpeakingId] = useState<string | null>(null);
    const recognitionRef = useRef<any>(null);

    const startListening = useCallback(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech recognition isn't supported in this browser. Please try Google Chrome.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'hi-IN'; // Dual detection default for Hindi/English 

        recognition.onresult = (event: any) => {
            let currentTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                currentTranscript += event.results[i][0].transcript;
            }
            // Pass the interim or final transcript in real-time
            if (currentTranscript) {
                onResult(currentTranscript);
            }
        };

        recognition.onerror = (event: any) => {
            console.error("Speech recognition error:", event.error);
            if (event.error === 'network') {
                alert("Speech recognition failed due to a network error. This browser's speech service might be blocked or temporarily unavailable. Please type your message instead.");
            }
            setIsListening(false);
        };

        recognition.onend = () => setIsListening(false);

        recognitionRef.current = recognition;
        recognition.start();
        setIsListening(true);
    }, [onResult]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
        }
    }, []);

    const speakResponse = useCallback((text: string, id: string, lang = 'hi-IN') => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel(); // Cancel any ongoing speech

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;

        // Force browser to use a voice matching the requested language, 
        // otherwise it might fallback to the OS default (e.g. English) reading Hindi text.
        const voices = window.speechSynthesis.getVoices();
        const languagePrefix = lang.split('-')[0]; // 'hi' or 'en'
        const matchingVoice = voices.find(v => v.lang.startsWith(languagePrefix));
        if (matchingVoice) {
            utterance.voice = matchingVoice;
        }

        utterance.onstart = () => setSpeakingId(id);
        utterance.onend = () => {
            setSpeakingId(prev => prev === id ? null : prev);
        };
        utterance.onerror = () => {
            setSpeakingId(prev => prev === id ? null : prev);
        };

        window.speechSynthesis.speak(utterance);
    }, []);

    const stopSpeaking = useCallback(() => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        setSpeakingId(null);
    }, []);

    return { isListening, speakingId, startListening, stopListening, speakResponse, stopSpeaking };
}
