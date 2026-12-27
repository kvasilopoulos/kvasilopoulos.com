import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import { Favicon } from "@/components/Favicon";

const inter = Inter({ subsets: ["latin"] });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
    title: "Kostas Vasilopoulos | Machine Learning Engineer",
    description: "Personal website of Kostas Vasilopoulos, Machine Learning Engineer",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.className} ${display.variable}`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className="min-h-screen bg-background">
                        <Favicon />
                        <Navbar />
                        <main className="container mx-auto px-4 py-8">{children}</main>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
} 