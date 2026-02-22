"use client";

import Link from 'next/link';
import { LayoutDashboard, MessageSquare, LineChart, BookOpen } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function ModernSidebar() {
    const pathname = usePathname();
    const links = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/assistant', label: 'AI Assistant', icon: MessageSquare },
        { href: '/insights', label: 'Insights', icon: LineChart },
        { href: '/learn', label: 'Learn', icon: BookOpen },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col pt-6 hidden md:flex hidden-scrollbar transition-colors">
            <div className="px-6 mb-8 font-semibold text-lg tracking-tight text-slate-900 dark:text-slate-50">NPS Saathi</div>
            <nav className="flex-1 px-4 space-y-1">
                {links.map((link) => {
                    const active = pathname === link.href;
                    return (
                        <Link key={link.href} href={link.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-50' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-50'
                                }`}>
                            <link.icon className="w-4 h-4" />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
