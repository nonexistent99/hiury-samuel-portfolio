import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hiury Samuel Brandão | IA, Marketing e Operações Digitais",
  description:
    "Portfólio premium de Hiury Samuel Brandão: gestor de marketing, desenvolvedor e especialista em IA aplicada a negócios, automações, dados e sistemas SaaS.",
  keywords: [
    "Hiury Samuel Brandão",
    "gestão de marketing",
    "inteligência artificial",
    "automação WhatsApp",
    "SaaS",
    "análise de dados",
    "operações digitais",
  ],
  authors: [{ name: "Hiury Samuel Brandão" }],
  creator: "Hiury Samuel Brandão",
  openGraph: {
    title: "Hiury Samuel Brandão | IA, Marketing e Operações Digitais",
    description:
      "Sistemas, automações e operações digitais com IA para unir estratégia, execução e crescimento.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
