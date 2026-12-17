import type { Metadata } from "next";
import { profile } from "@/content/profile";
import "./globals.css";

const title = `${profile.name} | ${profile.role}`;
const description =
  "Portfolio of Emillyn Muniz, Software Engineer at Nubank: high-scale platforms with Clojure, Datomic, React, and TypeScript, Template Studio, more than 9 billion notifications per month, and a credit card architecture built for international expansion.";

export const metadata: Metadata = {
  metadataBase: new URL("https://emillynmuniz.dev"),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  keywords: [
    "Emillyn Muniz",
    "Software Engineer",
    "Nubank",
    "Clojure",
    "Datomic",
    "React",
    "TypeScript",
    "microservices",
    "high-scale platforms",
  ],
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: profile.name,
    images: [{ url: "/paisagem.svg", width: 1584, height: 396, alt: profile.quote }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/paisagem.svg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
