import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سلام | Welcome",
  description: "A warm Persian greeting with cultural notes and helpful phrases.",
  keywords: [
    "سلام",
    "Persian greeting",
    "Farsi",
    "hello",
    "culture"
  ],
  openGraph: {
    title: "سلام | Persian Welcome",
    description: "Discover the meaning of سلام and learn how to greet in Persian.",
    url: "https://agentic-0324ffc2.vercel.app",
    siteName: "Salam",
    locale: "fa_IR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "سلام | Persian Welcome",
    description: "Discover the meaning of سلام and learn how to greet in Persian."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
