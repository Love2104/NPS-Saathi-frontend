"use client";

import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

function LayoutInner({ children }: { children: React.ReactNode }) {
    const { language } = useLanguage();

    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar language={language} />
            <div className="flex-1 ml-60">
                <Header />
                <main className="pt-14">{children}</main>
            </div>
        </div>
    );
}

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <LanguageProvider>
            <LayoutInner>{children}</LayoutInner>
        </LanguageProvider>
    );
}
