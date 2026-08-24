import { Archivo, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const archivo = Archivo({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-archivo",
    weight: ["400", "500", "600", "700"],
});

import type { Metadata, Viewport } from "next";
import QueryProvider from "@/components/providers/query-provider";

export const metadata: Metadata = {
  title: "Kelola - Waste Management",
  description: "Smart Waste Management Solution",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Kelola",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id" className={cn("font-sans", geist.variable)}>
            <body className={`${archivo.className} antialiased `}>
                <QueryProvider>
                    {children}
                </QueryProvider>
            </body>
        </html>
    );
}
