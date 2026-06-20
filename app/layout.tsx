import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NodeBackground from "@/components/NodeBackground";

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

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: {
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`
  },
  description: personalInfo.description,
  keywords: ["Portafolio", "Desarrollador", "Next.js", "SEO", personalInfo.title, "Cloud", "DevOps"],
  authors: [{ name: personalInfo.name }],
  openGraph: {
    title: `${personalInfo.name} | Portafolio`,
    description: personalInfo.description,
    url: personalInfo.siteUrl,
    siteName: personalInfo.name,
    images: [
      {
        url: personalInfo.avatar,
        width: 1200,
        height: 630,
      }
    ],
    locale: 'es_PE',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
    >
      <body className="app-container">
        <NodeBackground />
        <Header />
        <main className="content-wrapper">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
