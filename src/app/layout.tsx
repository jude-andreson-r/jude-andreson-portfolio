import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Jude Andreson — AI Engineer Portfolio",
  description:
    "Cinematic AI Engineer portfolio of Jude Andreson — Generative AI, Prompt Engineering, Computer Vision. Transforming ideas into intelligent AI solutions.",
  keywords: [
    "Jude Andreson",
    "AI Engineer",
    "Generative AI",
    "Prompt Engineering",
    "Computer Vision",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Jude Andreson" }],
  openGraph: {
    title: "Jude Andreson — AI Engineer Portfolio",
    description:
      "Cinematic AI Engineer portfolio — Generative AI, Prompt Engineering, Computer Vision.",
    siteName: "Jude Andreson — AI Engineer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jude Andreson — AI Engineer Portfolio",
    description:
      "Cinematic AI Engineer portfolio — Generative AI, Prompt Engineering, Computer Vision.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${bebas.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
