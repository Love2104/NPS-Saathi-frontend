"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getLearnCards } from "@/lib/api";
import {
    Landmark,
    Layers,
    Receipt,
    TrendingUp,
    ShieldCheck,
    PiggyBank,
    LogOut,
    UserPlus,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
    landmark: Landmark,
    layers: Layers,
    receipt: Receipt,
    "trending-up": TrendingUp,
    "shield-check": ShieldCheck,
    "piggy-bank": PiggyBank,
    "log-out": LogOut,
    "user-plus": UserPlus,
};

interface LearnCard {
    id: number;
    icon: string;
    title: { en: string; hi: string };
    description: { en: string; hi: string };
    category: string;
}

export default function LearnPage() {
    const { language, t } = useLanguage();
    const [cards, setCards] = useState<LearnCard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getLearnCards()
            .then((data) => setCards(data.cards))
            .catch(() => {
                // Fallback if backend is offline
                setCards([]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <div className="mb-6">
                <h1 className="text-xl font-semibold text-slate-900">
                    {t("Learn About NPS", "NPS के बारे में जानें")}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    {t(
                        "Easy-to-understand guides about pension planning and financial literacy.",
                        "पेंशन योजना और वित्तीय साक्षरता के बारे में आसान मार्गदर्शिकाएँ।"
                    )}
                </p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="border border-slate-200 rounded-xl p-5 animate-pulse"
                        >
                            <div className="w-9 h-9 bg-slate-100 rounded-lg mb-3" />
                            <div className="h-4 w-32 bg-slate-100 rounded mb-2" />
                            <div className="h-3 w-full bg-slate-100 rounded mb-1" />
                            <div className="h-3 w-3/4 bg-slate-100 rounded" />
                        </div>
                    ))}
                </div>
            ) : cards.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-sm text-slate-500">
                        {t(
                            "Could not load learning content. Make sure the backend server is running.",
                            "शिक्षण सामग्री लोड नहीं हो सकी। सुनिश्चित करें कि बैकएंड सर्वर चल रहा है।"
                        )}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cards.map((card) => {
                        const IconComponent = iconMap[card.icon] || Landmark;
                        return (
                            <div
                                key={card.id}
                                className="border border-slate-200 rounded-xl p-5 bg-white shadow-sm hover:border-slate-300 transition-colors"
                            >
                                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
                                    <IconComponent className="w-4 h-4 text-blue-600" />
                                </div>
                                <h3 className="text-sm font-medium text-slate-900 mb-1.5">
                                    {card.title[language]}
                                </h3>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {card.description[language]}
                                </p>
                                <span className="inline-block mt-3 text-[11px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                                    {card.category}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
