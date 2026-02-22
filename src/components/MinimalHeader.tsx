"use client";
import { Moon, Sun } from 'lucide-react';
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function MinimalHeader() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return (
        <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-between px-6 transition-colors">
            <div className="w-full h-full"></div>
        </header>
    );

    return (
        <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-between px-6 transition-colors">
            <div className="font-medium text-slate-900 dark:text-slate-50 md:hidden">NPS Saathi</div>
            <div className="flex items-center gap-4 ml-auto">
                <button
                    onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                    className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Toggle theme"
                >
                    {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
            </div>
        </header>
    );
}
