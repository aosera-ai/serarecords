"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

const navigation = [
  ["Studio", "#about-us"],
  ["Services", "#distribution"],
  ["Highlights", "#highlights"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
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
        <Link className="wordmark" href="/" aria-label="Sera Records home">SERA<span>RECORDS</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="button button-outline header-cta" href="#submit">Submit a demo <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "+"}</span></button>
      </div>
      <AnimatePresence>
        {open && <motion.nav
          id="mobile-navigation"
          className="mobile-nav shell"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          {[...navigation, ["Submit a demo", "#submit"]].map(([label, href]) => <a key={href} href={href} onClick={() => {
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

  return null;
}

export function DemoForm({ contactEmail }: { contactEmail?: string }) {
  const [status, setStatus] = useState("");

  function prepareDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const track = String(data.get("track")).trim();
    const message = String(data.get("message")).trim();

    if (!name || !message || !/^https?:\/\//i.test(track)) {
      setStatus("Enter your name, an HTTP or HTTPS track link, and a message.");
      return;
    }

    const subject = `Sera Records demo — ${name}`;
    const body = `Artist: ${name}\nEmail: ${email}\nTrack: ${track}\n\n${message}`;
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Send the prepared message from your email app.");
      return;
    }

    const file = URL.createObjectURL(new Blob([`${subject}\n\n${body}`], { type: "text/plain;charset=utf-8" }));
    const download = document.createElement("a");
    download.href = file;
    download.download = "sera-records-demo.txt";
    download.click();
    window.setTimeout(() => URL.revokeObjectURL(file), 1000);
    setStatus("Your demo brief is ready to share as a text file.");
  }

  return (
    <form className="demo-form" id="share-demo" onSubmit={prepareDemo} data-reveal>
      <div className="form-row">
        <label>Artist name <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email <input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
      </div>
      <label>Track link <input name="track" type="url" placeholder="https://" required maxLength={500} /></label>
      <label>Tell us about your project <textarea name="message" required rows={4} maxLength={1200} /></label>
      <button className="button button-dark" type="submit">{contactEmail ? "Open email draft" : "Download demo brief"} <span aria-hidden="true">↗</span></button>
      <p role="status" className="form-status">{status}</p>
    </form>
  );
}
