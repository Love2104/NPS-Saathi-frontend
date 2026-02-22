"use client";

import { AIChatWindow } from '@/components/AIChatWindow';
import { ForecastPanel } from '@/components/ForecastPanel';

export default function AssistantPage() {
    return (
        <div className="flex h-full gap-6">
            <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
                <AIChatWindow />
            </div>
            <div className="w-[400px] bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 overflow-y-auto hidden lg:block transition-colors">
                <ForecastPanel />
            </div>
        </div>
    );
}
