"use client";

import Link from "next/link";
import { useLanguage } from "./language";

export default function NotFound() {
  const { language } = useLanguage();
  const isIndonesian = language === "id";
  return (
    <main className="shell missing">
      <p className="eyebrow"><i /> Sera Records</p>
      <h1>{isIndonesian ? "Halaman tidak ditemukan." : "Page not found."}</h1>
      <Link className="button button-accent" href="/">{isIndonesian ? "Kembali ke studio" : "Back to the studio"} <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
