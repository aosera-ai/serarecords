import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { LanguageProvider } from "./language";
import { languageCookie, siteMetadata } from "./locales";
import "./globals.css";

async function getLanguage() {
  return (await cookies()).get(languageCookie)?.value === "id" ? "id" : "en";
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = siteMetadata[await getLanguage()];
  return {
    title: { default: title, template: "%s | Sera Records" },
    description,
    applicationName: "Sera Records",
    openGraph: { title, description, type: "website", siteName: "Sera Records" },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const language = await getLanguage();
  return <html lang={language}><body><LanguageProvider initialLanguage={language}>{children}</LanguageProvider></body></html>;
}
