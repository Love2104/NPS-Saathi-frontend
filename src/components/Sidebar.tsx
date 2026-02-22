"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    MessageSquare,
    LayoutDashboard,
    BookOpen,
    Shield,
} from "lucide-react";

const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: { en: "Dashboard", hi: "डैशबोर्ड" } },
    { href: "/chat", icon: MessageSquare, label: { en: "Chat", hi: "चैट" } },
    { href: "/learn", icon: BookOpen, label: { en: "Learn", hi: "सीखें" } },
];

interface SidebarProps {
    language: "en" | "hi";
}

export default function Sidebar({ language }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="w-60 h-screen border-r border-slate-200 bg-white flex flex-col fixed left-0 top-0 z-30">
            {/* Logo */}
            <div className="px-5 py-5 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Shield className="w-4 h-4 text-white" />
                    </div>
                    <div>
                        <h1 className="text-sm font-semibold text-slate-900 tracking-tight">
                            NPS Saathi
                        </h1>
                        <p className="text-[11px] text-slate-400">
                            {language === "en" ? "Pension Assistant" : "पेंशन सहायक"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isActive
                                    ? "bg-slate-100 text-slate-900 font-medium"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                                }`}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label[language]}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="px-4 py-4 border-t border-slate-200">
                <p className="text-[11px] text-slate-400 text-center">
                    {language === "en"
                        ? "Built for Hackathon 2026"
                        : "हैकथॉन 2026 के लिए बनाया गया"}
                </p>
            </div>
        </aside>
    );
}
