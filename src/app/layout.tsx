import './globals.css';
import { ModernSidebar } from '@/components/ModernSidebar';
import { MinimalHeader } from '@/components/MinimalHeader';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
    title: 'NPS Saathi',
    description: 'Multilingual AI Pension Assistant',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="flex h-screen overflow-hidden antialiased bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-50 transition-colors">
                <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
                    <LanguageProvider>
                        <ModernSidebar />
                        <div className="flex-1 flex flex-col">
                            <MinimalHeader />
                            <main className="flex-1 overflow-y-auto p-6">{children}</main>
                        </div>
                    </LanguageProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
