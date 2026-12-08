"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useLanguage } from "./language";

const headerCopy = {
  en: { links: ["Studio", "Services", "Highlights", "Contact"], home: "Sera Records home", main: "Main navigation", mobile: "Mobile navigation", submit: "Submit a demo", menu: "Menu", close: "Close", language: "Site language" },
  id: { links: ["Studio", "Layanan", "Pilihan", "Kontak"], home: "Beranda Sera Records", main: "Navigasi utama", mobile: "Navigasi seluler", submit: "Kirim demo", menu: "Menu", close: "Tutup", language: "Bahasa situs" },
};
const sections = ["#about-us", "#distribution", "#highlights", "#contact"];

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const t = headerCopy[language];
  const navigation = sections.map((href, index) => [t.links[index], href]);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <header className="site-header" id="top" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label={t.home}>SERA<span>RECORDS</span></Link>
        <nav className="desktop-nav" aria-label={t.main}>
          {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={t.language}>
            <button type="button" lang="id" aria-label="ID · Bahasa Indonesia" aria-pressed={language === "id"} onClick={() => setLanguage("id")}>ID</button>
            <button type="button" lang="en" aria-label="EN · English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          </div>
          <a className="button button-outline header-cta" href="#submit">{t.submit} <span aria-hidden="true">↗</span></a>
          <button className="menu-toggle" ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}>{open ? t.close : t.menu} <span aria-hidden="true">{open ? "×" : "+"}</span></button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav
          id="mobile-navigation"
          className="mobile-nav shell"
          aria-label={t.mobile}
          initial={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          {[...navigation, [t.submit, "#submit"]].map(([label, href]) => <a key={href} href={href} onClick={() => {
            setOpen(false);
            const section = document.querySelector<HTMLElement>(href);
            section?.setAttribute("tabindex", "-1");
            section?.focus({ preventScroll: true });
          }}>{label}<span aria-hidden="true">↗</span></a>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}

export function StudioMotion() {
  const { language } = useLanguage();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-enter", { y: 24, opacity: 0.15, duration: 0.8, stagger: 0.13, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.fromTo(".studio-image", { backgroundPosition: "50% 35%" }, {
        backgroundPosition: "50% 65%",
        ease: "none",
        scrollTrigger: { trigger: ".studio-image", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0.4,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 91%", once: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [language]);

  return null;
}

const formCopy = {
  en: { artist: "Artist name", email: "Email", track: "Track link", message: "Tell us about your project", draft: "Open email draft", download: "Download demo brief", invalid: "Enter your name, an HTTP or HTTPS track link, and a message.", send: "Send the prepared message from your email app.", ready: "Your demo brief is ready to share as a text file.", subject: "Sera Records demo", artistField: "Artist", trackField: "Track" },
  id: { artist: "Nama artis", email: "Email", track: "Tautan lagu", message: "Ceritakan proyek Anda", draft: "Buka draf email", download: "Unduh ringkasan demo", invalid: "Masukkan nama, tautan lagu HTTP atau HTTPS, dan pesan.", send: "Kirim draf pesan dari aplikasi email Anda.", ready: "Ringkasan demo siap dibagikan sebagai berkas teks.", subject: "Demo untuk Sera Records", artistField: "Artis", trackField: "Lagu" },
};

export function DemoForm({ contactEmail }: { contactEmail?: string }) {
  const { language } = useLanguage();
  const t = formCopy[language];
  const [status, setStatus] = useState<"invalid" | "send" | "ready">();

  function prepareDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const track = String(data.get("track")).trim();
    const message = String(data.get("message")).trim();

    if (!name || !message || !/^https?:\/\//i.test(track)) {
      setStatus("invalid");
      return;
    }

    const subject = `${t.subject} — ${name}`;
    const body = `${t.artistField}: ${name}\n${t.email}: ${email}\n${t.trackField}: ${track}\n\n${message}`;
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("send");
      return;
    }

    const file = URL.createObjectURL(new Blob([`${subject}\n\n${body}`], { type: "text/plain;charset=utf-8" }));
    const download = document.createElement("a");
    download.href = file;
    download.download = "sera-records-demo.txt";
    download.click();
    window.setTimeout(() => URL.revokeObjectURL(file), 1000);
    setStatus("ready");
  }

  return (
    <form className="demo-form" id="share-demo" onSubmit={prepareDemo} data-reveal>
      <div className="form-row">
        <label>{t.artist} <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>{t.email} <input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
      </div>
      <label>{t.track} <input name="track" type="url" placeholder="https://" required maxLength={500} /></label>
      <label>{t.message} <textarea name="message" required rows={4} maxLength={1200} /></label>
      <button className="button button-dark" type="submit">{contactEmail ? t.draft : t.download} <span aria-hidden="true">↗</span></button>
      <p role="status" className="form-status">{status && t[status]}</p>
    </form>
  );
}
