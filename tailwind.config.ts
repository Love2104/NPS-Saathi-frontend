import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: 'class',
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        extend: {
            colors: {
                slate: {
                    50: '#f8fafc',
                    200: '#e2e8f0',
                    900: '#0f172a',
                },
            }
        },
    },
    plugins: [],
};
export default config;
