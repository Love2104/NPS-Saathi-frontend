"use client";

import { useLanguage } from "@/context/LanguageContext";
import {
    MessageSquare,
    BookOpen,
    TrendingUp,
    Users,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const { t } = useLanguage();

    const stats = [
        {
            label: t("NPS Subscribers", "NPS ग्राहक"),
            value: "7.4 Cr+",
            icon: Users,
            change: t("+12% this year", "+12% इस वर्ष"),
        },
        {
            label: t("AUM", "प्रबंधित संपत्ति"),
            value: "₹12.8 L Cr",
            icon: TrendingUp,
            change: t("+18% growth", "+18% वृद्धि"),
        },
    ];

    const quickActions = [
        {
            title: t("Ask NPS Saathi", "NPS साथी से पूछें"),
            description: t(
                "Chat with our AI assistant about NPS, tax benefits, and retirement planning.",
                "NPS, कर लाभ और सेवानिवृत्ति योजना के बारे में हमारे AI सहायक से चैट करें।"
            ),
            href: "/chat",
            icon: MessageSquare,
        },
        {
            title: t("Learn About NPS", "NPS के बारे में जानें"),
            description: t(
                "Browse easy-to-understand articles about pension planning and NPS features.",
                "पेंशन योजना और NPS सुविधाओं के बारे में आसान लेख पढ़ें।"
            ),
            href: "/learn",
            icon: BookOpen,
        },
    ];

    return (
        <div className="p-6 max-w-5xl mx-auto space-y-6">
            {/* Welcome */}
            <div>
                <h1 className="text-xl font-semibold text-slate-900">
                    {t("Dashboard", "डैशबोर्ड")}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    {t(
                        "Your pension planning overview",
                        "आपकी पेंशन योजना का अवलोकन"
                    )}
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="border border-slate-200 rounded-xl p-5 bg-white shadow-sm"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-sm text-slate-500">{stat.label}</p>
                            <stat.icon className="w-4 h-4 text-slate-400" />
                        </div>
                        <p className="text-2xl font-semibold text-slate-900">
                            {stat.value}
                        </p>
                        <p className="text-xs text-emerald-600 mt-1">{stat.change}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-sm font-medium text-slate-700 mb-3">
                    {t("Quick Actions", "त्वरित कार्य")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quickActions.map((action) => (
                        <Link
                            key={action.href}
                            href={action.href}
                            className="group border border-slate-200 rounded-xl p-5 bg-white shadow-sm hover:border-slate-300 transition-colors"
                        >
                            <div className="flex items-start gap-3">
                                <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                                    <action.icon className="w-4 h-4 text-blue-600" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-medium text-slate-900 flex items-center gap-1">
                                        {action.title}
                                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-1">
                                        {action.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* NPS Tip */}
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
                <h3 className="text-sm font-medium text-slate-800 mb-2">
                    💡 {t("Did You Know?", "क्या आप जानते हैं?")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                        "Investing ₹5,000 per month in NPS from age 25 can grow to over ₹1.1 Crore by age 60, assuming 10% annual returns. The power of compounding makes early investment incredibly valuable!",
                        "25 वर्ष की आयु से NPS में ₹5,000 प्रति माह निवेश करने पर 10% वार्षिक रिटर्न मानते हुए 60 वर्ष तक ₹1.1 करोड़ से अधिक हो सकता है। चक्रवृद्धि की शक्ति जल्दी निवेश को अत्यंत मूल्यवान बनाती है!"
                    )}
                </p>
            </div>
        </div>
    );
}
