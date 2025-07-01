import type { Metadata } from "next";
import React from "react";
import { Jura, Fustat, Inter } from "next/font/google";

import Navbar from "@/components/Navbar";
import Providers from "@/providers";

import "@/globals.css";
import Footer from "@/components/Footer";

const jura = Jura({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-jura",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-inter",
    display: "swap",
});

const fustat = Fustat({
    subsets: ["latin"],
    weight: ["200", "300", "400", "500", "600", "700", "800"],
    variable: "--font-fustat",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Agamify - Universal Codebase Translator & Function Visualizer",
    description: "Intelligent system to translate, refactor, and visualize source code across any codebase. Automate cross-language migration, rapid prototyping, and modernize legacy code with AI-powered translation and interactive visualization.",
    keywords: [
        "code translation",
        "codebase migration",
        "cross-framework",
        "legacy code modernization",
        "function visualizer",
        "rapid prototyping",
        "developer tools",
        "React to Vue",
        "Angular migration",
        "code refactoring",
        "AI-powered development",
        "framework migration",
        "code visualization",
        "DOM analysis",
        "RAG pipeline",
        "GitHub integration"
    ],
    authors: [
        { name: "Ekaspreet Singh Atwal", url: "https://ekas.site" },
        { name: "Gursimran Singh", url: "https://gursimran.me" },
        { name: "Aagam Jain", url: "http://aagam.framer.website" }
    ],
    creator: "Agamify",
    publisher: "Agamify",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL("https://agamify.com"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Agamify - Universal Codebase Translator & Function Visualizer",
        description: "Translate, refactor, and visualize source code across any framework. Automate migrations from React to Vue, Angular, Svelte and more with AI-powered precision.",
        url: "https://agamify.com",
        siteName: "Agamify",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/images/og-image.png",
                width: 1200,
                height: 630,
                alt: "Agamify - Universal Codebase Translator",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Agamify - Universal Codebase Translator & Function Visualizer",
        description: "Automate cross-framework migration, modernize legacy code, and visualize function flows with AI-powered translation.",
        images: ["/images/twitter-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body
                className={`${jura.variable} ${inter.variable} ${fustat.variable} transition-colors duration-300`}
            >
                <Providers>
                    <Navbar />
                    {children}
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
