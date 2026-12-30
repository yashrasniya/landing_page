import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from "path"


export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        outDir: 'build', // CRA's default build output
        rollupOptions: {
            // Static pages with their own HTML, so search engines get the full text without running React.
            input: {
                main: path.resolve(__dirname, 'index.html'),
                goldLoanEmi: path.resolve(__dirname, 'gold-loan-emi-calculator/index.html'),
                goldLoanEmiHindi: path.resolve(__dirname, 'gold-loan-emi-calculator/hi/index.html'),
            },
        },
    },
    server: {
        port: 5173
    }
});