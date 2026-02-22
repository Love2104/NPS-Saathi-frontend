"use client";

import { ForecastPanel } from "@/components/ForecastPanel";

export default function InsightsPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            <h1 className="text-2xl font-semibold text-slate-900">Pension Insights</h1>
            <p className="text-slate-600 max-w-2xl">
                Explore your retirement forecast and how different contribution amounts affect your corpus over time. Play with the calculator below to see real-time projections.
            </p>
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto w-full max-w-4xl">
                <ForecastPanel />
            </div>
        </div>
    );
}
