"use client";
import { useState, useMemo } from 'react';
import { PensionGraphCard } from './PensionGraphCard';

export function ForecastPanel() {
    const [age, setAge] = useState(30);
    const [contribution, setContribution] = useState(5000);
    const [retirementAge, setRetirementAge] = useState(60);
    const rate = 0.10;

    const chartData = useMemo(() => {
        const data = [];
        let corpus = 0;
        for (let currentAge = age; currentAge <= retirementAge; currentAge++) {
            const years = currentAge - age;
            corpus = (contribution * 12) * ((Math.pow(1 + rate, years) - 1) / rate);
            data.push({ age: currentAge, corpus: Math.round(corpus) });
        }
        return data;
    }, [age, contribution, retirementAge]);

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl relative transition-colors shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="50" fill="currentColor" />
                </svg>
            </div>

            <div className="p-6 pb-2">
                <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-8 text-lg">Retirement Forecast</h3>

                <div className="space-y-6 bg-slate-50/50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex justify-between items-end">
                            <span>Current Age</span>
                            <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">{age} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">yrs</span></span>
                        </label>
                        <input
                            type="range" min="18" max={retirementAge - 1}
                            value={age}
                            onChange={(e) => setAge(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-500 transition-all"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex justify-between items-end">
                            <span>Retirement Age</span>
                            <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">{retirementAge} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">yrs</span></span>
                        </label>
                        <input
                            type="range" min={Math.max(40, age + 1)} max="75"
                            value={retirementAge}
                            onChange={(e) => setRetirementAge(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-500 transition-all"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex justify-between items-end">
                            <span>Monthly Contribution</span>
                            <span className="text-lg font-semibold text-slate-900 dark:text-slate-50">₹{contribution.toLocaleString("en-IN")}</span>
                        </label>
                        <input
                            type="range" min="500" max="50000" step="500"
                            value={contribution}
                            onChange={(e) => setContribution(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-500 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-2 pt-6 border-t border-slate-100 dark:border-slate-800 p-6 pt-0 transition-colors">
                <div className="flex justify-between items-end mt-6 mb-6">
                    <div>
                        <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Estimated Corpus at Age {retirementAge}</div>
                        <div className="text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                            ₹{chartData[chartData.length - 1]?.corpus.toLocaleString("en-IN") || 0}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-md inline-block">
                            10% p.a. Growth
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800 h-72 transition-colors">
                    <PensionGraphCard data={chartData} />
                </div>
            </div>
        </div>
    );
}
