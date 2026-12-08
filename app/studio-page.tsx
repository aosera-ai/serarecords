"use client";

import Link from "next/link";
import { Fragment } from "react";
import { AudioPlayer } from "./player";
import { DemoForm, SiteHeader, StudioMotion } from "./interactions";
import { useLanguage } from "./language";

const copy = {
  en: {
    skip: "Skip to content",
    studioType: "Independent music studio",
    hero: ["Sound worth", "turning ", "up."],
    intro: "Recording, production and release for independent artists.",
    submit: "Submit a demo",
    band: ["Recording", "Production", "Mix & master", "Distribution"],
    studio: "The studio",
    studioTitle: ["Make it", "sound like ", "you."],
    about: "Sera Records works with independent artists from the first studio session through release. Bring us a voice memo, a finished demo, or a project you’re ready to take further.",
    exploreServices: "Explore our services",
    services: "Services",
    serviceTitle: ["From take one", "to ", "release."],
    serviceIntro: "Work with the studio at any stage of your project.",
    serviceList: [
      ["Recording & production", "Shape your ideas in the studio, from the first rough take to the final arrangement."],
      ["Mix & master", "Find the space, detail and weight your tracks need to translate beyond the studio."],
      ["Distribution", "Build a release plan, prepare your masters and bring your music to streaming platforms."],
    ],
    process: "How it works",
    steps: [
      ["Send a demo", "Tell us what you’re making. A rough idea is enough to begin."],
      ["Make the record", "Develop and record the track, then refine the mix and master together."],
      ["Plan the release", "Prepare your artwork and metadata, and decide how the music reaches listeners."],
    ],
    highlights: "Highlights",
    sessions: ["Studio", "sessions."],
    listen: "Listen to three original electronic sound sketches.",
    demo: "Demo submissions",
    demoTitle: ["Let’s hear", "your ", "sound."],
    demoIntro: "Share a link to one track and tell us what you’d like to work on.",
    home: "Sera Records home",
    contact: "Contact",
    prepare: "Prepare a demo",
    explore: "Explore",
    studioLink: "Studio",
    top: "Back to top",
  },
  id: {
    skip: "Lewati ke konten",
    studioType: "Studio musik independen",
    hero: ["Musik yang layak", "diputar lebih ", "keras."],
    intro: "Rekaman, produksi, dan rilisan untuk musisi independen.",
    submit: "Kirim demo",
    band: ["Rekaman", "Produksi", "Mix & master", "Distribusi"],
    studio: "Studio kami",
    studioTitle: ["Buat musik", "dengan ciri khas ", "Anda."],
    about: "Sera Records mendampingi musisi independen dari sesi rekaman pertama hingga rilis. Bawa rekaman suara, demo yang sudah jadi, atau proyek yang ingin Anda kembangkan.",
    exploreServices: "Lihat layanan kami",
    services: "Layanan",
    serviceTitle: ["Dari rekaman", "hingga ", "rilis."],
    serviceIntro: "Mulai bekerja sama dengan studio di tahap mana pun dalam proyek Anda.",
    serviceList: [
      ["Rekaman & produksi", "Kembangkan ide Anda di studio, dari rekaman awal hingga aransemen akhir."],
      ["Mixing & mastering", "Atur ruang, detail, dan karakter lagu agar terdengar baik di berbagai perangkat."],
      ["Distribusi", "Susun rencana rilis, siapkan hasil mastering, dan hadirkan musik Anda di platform streaming."],
    ],
    process: "Cara kerja kami",
    steps: [
      ["Kirim demo", "Ceritakan musik yang sedang Anda buat. Ide awal sudah cukup untuk memulai."],
      ["Buat rekaman", "Kembangkan dan rekam lagu, lalu sempurnakan hasil mixing dan mastering bersama."],
      ["Rencanakan rilis", "Siapkan sampul dan metadata, lalu tentukan cara menjangkau pendengar."],
    ],
    highlights: "Pilihan",
    sessions: ["Sesi", "studio."],
    listen: "Dengarkan tiga cuplikan musik elektronik orisinal.",
    demo: "Pengiriman demo",
    demoTitle: ["Kami ingin", "mendengar ", "musik Anda."],
    demoIntro: "Bagikan tautan ke satu lagu dan ceritakan proyek yang ingin Anda kerjakan.",
    home: "Beranda Sera Records",
    contact: "Kontak",
    prepare: "Siapkan demo",
    explore: "Jelajahi",
    studioLink: "Studio",
    top: "Kembali ke atas",
  },
};

export function StudioPage({ contactEmail, year }: { contactEmail?: string; year: number }) {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <p className="eyebrow hero-enter"><i /> {t.studioType}</p>
            <h1 id="hero-title" className="hero-enter">{t.hero[0]}<br />{t.hero[1]}<em>{t.hero[2]}</em></h1>
            <div className="hero-end hero-enter">
              <p>{t.intro}</p>
              <a href="#submit" className="button button-accent">{t.submit} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <div className="service-band"><div className="shell">
          {t.band.map((label, index) => <Fragment key={index}>{index > 0 && <b aria-hidden="true">✳</b>}<span>{label}</span></Fragment>)}
        </div></div>
        <section className="shell section studio" id="about-us" aria-labelledby="studio-title">
          <div className="studio-image" aria-hidden="true" />
          <div className="studio-copy" data-reveal>
            <p className="eyebrow"><i /> {t.studio}</p>
            <h2 id="studio-title">{t.studioTitle[0]}<br />{t.studioTitle[1]}<em>{t.studioTitle[2]}</em></h2>
            <p>{t.about}</p>
            <a className="text-link" href="#distribution">{t.exploreServices} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="section section-divider" id="distribution" aria-labelledby="services-title">
          <div className="shell">
            <header className="section-head" data-reveal>
              <div><p className="eyebrow"><i /> {t.services}</p><h2 id="services-title">{t.serviceTitle[0]}<br />{t.serviceTitle[1]}<em>{t.serviceTitle[2]}</em></h2></div>
              <p>{t.serviceIntro}</p>
            </header>
            <div className="service-list" data-reveal>
              {t.serviceList.map(([name, description], index) => <article key={index}><h3>{name}</h3><p>{description}</p></article>)}
            </div>
            <h3 className="process-title" id="process" data-reveal>{t.process}</h3>
            <ol className="process" data-reveal>
              {t.steps.map(([name, description], index) => <li key={index}><h4>{name}</h4><p>{description}</p></li>)}
            </ol>
          </div>
        </section>
        <section className="section section-divider" id="highlights" aria-labelledby="highlights-title">
          <div className="shell">
            <header className="section-head" data-reveal>
              <div><p className="eyebrow"><i /> {t.highlights}</p><h2 id="highlights-title">{t.sessions[0]} <em>{t.sessions[1]}</em></h2></div>
              <p>{t.listen}</p>
            </header>
            <AudioPlayer />
          </div>
        </section>
        <section className="section demo-section" id="submit" aria-labelledby="demo-title">
          <div className="shell demo-grid">
            <header id="get-in-touch" data-reveal><p className="eyebrow"><i /> {t.demo}</p><h2 id="demo-title">{t.demoTitle[0]}<br />{t.demoTitle[1]}<em>{t.demoTitle[2]}</em></h2><p>{t.demoIntro}</p></header>
            <DemoForm contactEmail={contactEmail} />
          </div>
        </section>
      </main>
      <footer className="footer" id="contact">
        <div className="shell">
          <div className="footer-main">
            <div><Link className="wordmark" href="/" aria-label={t.home}>SERA<span>RECORDS</span></Link><p>{t.studioType}</p></div>
            <div><h2>{t.contact}</h2>{contactEmail && <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>}<a className="text-link" href="#submit">{t.prepare} <span aria-hidden="true">↗</span></a></div>
            <div><h2>{t.explore}</h2><a href="#about-us">{t.studioLink}</a><a href="#distribution">{t.services}</a><a href="#highlights">{t.highlights}</a></div>
          </div>
          <div className="footer-end"><small>© {year} Sera Records</small><a href="#top">{t.top} ↑</a></div>
        </div>
      </footer>
      <StudioMotion />
    </>
  );
}
