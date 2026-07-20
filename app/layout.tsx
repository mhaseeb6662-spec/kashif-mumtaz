import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import PageLoader from "@/components/PageLoader";
export const metadata: Metadata = { title: `${profile.name} — ${profile.role}`, description: profile.tagline };
export const viewport: Viewport = { themeColor: "#0a0a0b", width: "device-width", initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ur" dir="rtl" className="scroll-smooth"><body className="font-body bg-ink-900 text-paper antialiased"><PageLoader/><ScrollProgress/>{children}<ScrollToTop/></body></html>}
