import Link from "next/link";
import { AudioPlayer } from "./player";
import { DemoForm, SiteHeader, StudioMotion } from "./interactions";

const services = [
  { name: "Recording & production", description: "Shape your ideas in the studio, from the first rough take to the final arrangement." },
  { name: "Mix & master", description: "Find the space, detail and weight your tracks need to translate beyond the studio." },
  { name: "Distribution", description: "Build a release plan, prepare your masters and bring your music to streaming platforms." },
];

const steps = [
  { name: "Send a demo", description: "Tell us what you’re making. A rough idea is enough to begin." },
  { name: "Make the record", description: "Develop and record the track, then refine the mix and master together." },
  { name: "Plan the release", description: "Prepare your artwork and metadata, and decide how the music reaches listeners." },
];

export default function Home() {
  const contactEmail = process.env.SERA_CONTACT_EMAIL?.trim();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-inner">
            <p className="eyebrow hero-enter"><i /> Independent music studio</p>
            <h1 id="hero-title" className="hero-enter">Sound worth<br />turning <em>up.</em></h1>
            <div className="hero-end hero-enter">
              <p>Recording, production and release<br className="desktop-break" /> for independent artists.</p>
              <a href="#submit" className="button button-accent">Submit a demo <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <div className="service-band"><div className="shell">
          <span>Recording</span><b aria-hidden="true">✳</b><span>Production</span><b aria-hidden="true">✳</b><span>Mix &amp; master</span><b aria-hidden="true">✳</b><span>Distribution</span>
        </div></div>
        <section className="shell section studio" id="about-us" aria-labelledby="studio-title">
          <div className="studio-image" aria-hidden="true" />
          <div className="studio-copy" data-reveal>
            <p className="eyebrow"><i /> The studio</p>
            <h2 id="studio-title">Make it<br />sound like <em>you.</em></h2>
            <p>Sera Records works with independent artists from the first studio session through release. Bring us a voice memo, a finished demo, or a project you’re ready to take further.</p>
            <a className="text-link" href="#distribution">Explore our services <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="section section-divider" id="distribution" aria-labelledby="services-title">
          <div className="shell">
            <header className="section-head" data-reveal>
              <div><p className="eyebrow"><i /> Services</p><h2 id="services-title">From take one<br />to <em>release.</em></h2></div>
              <p>Work with the studio at any stage of your project.</p>
            </header>
            <div className="service-list" data-reveal>
              {services.map((service) => <article key={service.name}><h3>{service.name}</h3><p>{service.description}</p></article>)}
            </div>
            <h3 className="process-title" id="process" data-reveal>How it works</h3>
            <ol className="process" data-reveal>
              {steps.map((step) => <li key={step.name}><h4>{step.name}</h4><p>{step.description}</p></li>)}
            </ol>
          </div>
        </section>
        <section className="section section-divider" id="highlights" aria-labelledby="highlights-title">
          <div className="shell">
            <header className="section-head" data-reveal>
              <div><p className="eyebrow"><i /> Highlights</p><h2 id="highlights-title">Studio <em>sessions.</em></h2></div>
              <p>Listen to three original electronic sound sketches.</p>
            </header>
            <AudioPlayer />
          </div>
        </section>
        <section className="section demo-section" id="submit" aria-labelledby="demo-title">
          <div className="shell demo-grid">
            <header id="get-in-touch" data-reveal><p className="eyebrow"><i /> Demo submissions</p><h2 id="demo-title">Let’s hear<br />your <em>sound.</em></h2><p>Share a link to one track and tell us what you’d like to work on.</p></header>
            <DemoForm contactEmail={contactEmail} />
          </div>
        </section>
      </main>
      <footer className="footer" id="contact">
        <div className="shell">
          <div className="footer-main">
            <div><Link className="wordmark" href="/" aria-label="Sera Records home">SERA<span>RECORDS</span></Link><p>Independent music studio</p></div>
            <div><h2>Contact</h2>{contactEmail && <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>}<a className="text-link" href="#submit">Prepare a demo <span aria-hidden="true">↗</span></a></div>
            <div><h2>Explore</h2><a href="#about-us">Studio</a><a href="#distribution">Services</a><a href="#highlights">Highlights</a></div>
          </div>
          <div className="footer-end"><small>© {new Date().getFullYear()} Sera Records</small><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
      <StudioMotion />
    </>
  );
}
