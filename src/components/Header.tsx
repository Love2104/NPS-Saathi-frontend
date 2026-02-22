"use client";

import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
    const { t } = useLanguage();

    return (
        <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6 fixed top-0 left-60 right-0 z-20">
            <div>
                <h2 className="text-sm font-medium text-slate-700">
                    {t("Welcome to NPS Saathi", "NPS साथी में आपका स्वागत है")}
                </h2>
            </div>
            <div className="flex items-center gap-4">
                <LanguageToggle />
            </div>
        </header>
    );
}
