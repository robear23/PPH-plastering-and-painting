import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PPH Plastering & Painting | Kingston upon Hull",
  description: "Professional plastering and painting services to transform and improve your home. The trusted choice for flawless, all-in-one home transformations in Kingston upon Hull and the East Riding of Yorkshire.",
  keywords: ["Plastering", "Painting", "Decorating", "Home Improvements", "Hull", "Kingston upon Hull", "East Riding of Yorkshire"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased flex flex-col selection:bg-accent selection:text-primary`}>
        {children}
      </body>
    </html>
  );
}
