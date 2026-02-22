"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { getForecast } from "@/lib/api";
import { useLanguage } from "@/context/LanguageContext";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

interface ForecastResult {
    totalCorpus: number;
    totalInvested: number;
    wealthGained: number;
    yearlyBreakdown: { year: number; age: number; corpus: number }[];
}

export default function CalculatorCard() {
    const { t } = useLanguage();
    const [age, setAge] = useState(25);
    const [contribution, setContribution] = useState(5000);
    const [retirementAge, setRetirementAge] = useState(60);
    const [result, setResult] = useState<ForecastResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleCalculate = async () => {
        setError("");
        setLoading(true);
        try {
            const data = await getForecast(age, contribution, retirementAge);
            setResult(data);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Calculation failed";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value: number) => {
        if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
        if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
        return `₹${value.toLocaleString("en-IN")}`;
    };

    return (
        <div className="border border-slate-200 rounded-xl bg-white shadow-sm">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100">
                <Calculator className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold text-slate-800">
                    {t("Pension Calculator", "पेंशन कैलकुलेटर")}
                </h3>
            </div>

            <div className="p-4 space-y-3">
                {/* Age */}
                <div>
                    <label className="text-xs text-slate-500 mb-1 block">
                        {t("Current Age", "वर्तमान आयु")}
                    </label>
                    <input
                        type="number"
                        min={18}
                        max={70}
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Monthly Contribution */}
                <div>
                    <label className="text-xs text-slate-500 mb-1 block">
                        {t("Monthly Contribution (₹)", "मासिक योगदान (₹)")}
                    </label>
                    <input
                        type="number"
                        min={100}
                        value={contribution}
                        onChange={(e) => setContribution(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Retirement Age */}
                <div>
                    <label className="text-xs text-slate-500 mb-1 block">
                        {t("Retirement Age", "सेवानिवृत्ति आयु")}
                    </label>
                    <input
                        type="number"
                        min={age + 1}
                        max={75}
                        value={retirementAge}
                        onChange={(e) => setRetirementAge(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                <button
                    onClick={handleCalculate}
                    disabled={loading}
                    className="w-full py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                    {loading
                        ? t("Calculating...", "गणना हो रही है...")
                        : t("Calculate", "गणना करें")}
                </button>

                {error && <p className="text-xs text-red-500">{error}</p>}

                {/* Result */}
                {result && (
                    <div className="pt-3 space-y-3 border-t border-slate-100">
                        <div className="text-center">
                            <p className="text-xs text-slate-500">
                                {t("Estimated Corpus", "अनुमानित कोष")}
                            </p>
                            <p className="text-xl font-semibold text-slate-900">
                                {formatCurrency(result.totalCorpus)}
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-1 text-center p-2 bg-slate-50 rounded-lg">
                                <p className="text-[11px] text-slate-400">
                                    {t("Invested", "निवेशित")}
                                </p>
                                <p className="text-xs font-medium text-slate-700">
                                    {formatCurrency(result.totalInvested)}
                                </p>
                            </div>
                            <div className="flex-1 text-center p-2 bg-slate-50 rounded-lg">
                                <p className="text-[11px] text-slate-400">
                                    {t("Returns", "लाभ")}
                                </p>
                                <p className="text-xs font-medium text-emerald-600">
                                    {formatCurrency(result.wealthGained)}
                                </p>
                            </div>
                        </div>

                        {/* Chart */}
                        {result.yearlyBreakdown.length > 0 && (
                            <div className="h-40">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={result.yearlyBreakdown}>
                                        <XAxis
                                            dataKey="age"
                                            tick={{ fontSize: 10, fill: "#94a3b8" }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            tick={{ fontSize: 10, fill: "#94a3b8" }}
                                            axisLine={false}
                                            tickLine={false}
                                            tickFormatter={(v) =>
                                                v >= 10000000
                                                    ? `${(v / 10000000).toFixed(0)}Cr`
                                                    : v >= 100000
                                                        ? `${(v / 100000).toFixed(0)}L`
                                                        : `${(v / 1000).toFixed(0)}K`
                                            }
                                        />
                                        <Tooltip
                                            formatter={(value: number) => [
                                                formatCurrency(value),
                                                t("Corpus", "कोष"),
                                            ]}
                                            labelFormatter={(label) => `${t("Age", "आयु")}: ${label}`}
                                            contentStyle={{
                                                fontSize: "12px",
                                                border: "1px solid #e2e8f0",
                                                borderRadius: "8px",
                                                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                                            }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="corpus"
                                            stroke="#2563eb"
                                            strokeWidth={2}
                                            dot={false}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
