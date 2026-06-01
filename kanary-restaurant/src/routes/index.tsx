import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import mg1 from "@/assets/mg1.png.asset.json";
import mg2 from "@/assets/mg2.png.asset.json";
import ay1 from "@/assets/ay1.png.asset.json";
import ay2 from "@/assets/ay2.png.asset.json";
import ko1 from "@/assets/ko1.png.asset.json";
import ko2 from "@/assets/ko2.png.asset.json";
import logo from "@/assets/logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kanary Restaurant | Thrissur" },
      { name: "description", content: "Arabian Grills & Kerala Delicacies — three outlets across Thrissur." },
      { property: "og:title", content: "Kanary Restaurant | Thrissur" },
      { property: "og:description", content: "Arabian Grills & Kerala Delicacies — three outlets across Thrissur." },
      { property: "og:image", content: logo.url },
    ],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap" },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" },
    ],
  }),
  component: Index,
});

const slides = [
  { src: mg1.url, label: "MG Road" },
  { src: mg2.url, label: "MG Road" },
  { src: ay1.url, label: "Ayyanthole" },
  { src: ay2.url, label: "Ayyanthole" },
  { src: ko1.url, label: "Koorkenchery" },
  { src: ko2.url, label: "Koorkenchery" },
  { src: logo.url, label: "Kanary Restaurant", isLogo: true },
];

const outlets = {
  mgroad: {
    title: "Kanary Restaurant — MG Road",
    address: "Near Thekkinkadu Maidan, MG Road, Thrissur, Kerala 680001",
    phone: "+914872331144",
    hours: "08:00 AM – 01:00 AM (Daily)",
    map: "https://maps.google.com/maps?q=Kanary%20Restaurant%20MG%20Road%20Thrissur&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  koorkenchery: {
    title: "Kanary Restaurant — Koorkenchery",
    address: "Kodungallur - Shornur Rd, Koorkenchery, Thrissur, Kerala 680007",
    phone: "+914872445566",
    hours: "11:00 AM – 01:00 AM (Daily)",
    map: "https://maps.google.com/maps?q=Kanary%20Restaurant%20Koorkenchery%20Thrissur&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  ayyanthole: {
    title: "Kanary Feast Restaurant — Ayyanthole",
    address: "Civil Line Rd, Near Court Complex, Ayyanthole, Thrissur, Kerala 680003",
    phone: "+914872382299",
    hours: "09:00 AM – 11:00 PM (Daily)",
    map: "https://maps.google.com/maps?q=Kanary%20Feast%20Restaurant%20Ayyanthole%20Thrissur&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
} as const;

type OutletKey = keyof typeof outlets;

function Index() {
  const [slide, setSlide] = useState(0);
  const [outlet, setOutlet] = useState<OutletKey>("mgroad");

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  const o = outlets[outlet];

  return (
    <>
      <style>{css}</style>

      <header>
        <nav className="navbar">
          <a href="#" className="logo-container">
            <img src={logo.url} alt="Kanary Logo" className="logo-img" />
          </a>
          <ul className="nav-links">
            <li><a href="#outlets">Our Branches</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

        </nav>
      </header>

      <div className="hours-banner">
        <i className="fa-solid fa-clock"></i>
        Open Daily &nbsp;·&nbsp; MG Road &amp; Koorkenchery until 1:00 AM &nbsp;·&nbsp; Ayyanthole until 11:00 PM
      </div>

      <section className="hero">
        <div className="hero-slides">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`hero-slide ${i === slide ? "is-active" : ""} ${s.isLogo ? "is-logo" : ""}`}
              style={s.isLogo ? undefined : { backgroundImage: `url(${s.src})` }}
            >
              {s.isLogo && <img src={s.src} alt={s.label} className="hero-slide-logo" />}
            </div>
          ))}
          <div className="hero-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-divider"></div>
          <p className="hero-tagline">Arabian Grills &amp; Kerala Delicacies</p>
          <p className="hero-sub">Thrissur, Kerala</p>
        </div>

        <div className="hero-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={`hero-dot ${i === slide ? "is-active" : ""}`}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </section>

      <section id="outlets" style={{ background: "var(--dark2)" }}>
        <div className="container">
          <h2 className="section-title">Our Outlets</h2>
          <p className="section-sub">Three Locations Across Thrissur</p>
          <div className="outlet-tabs">
            {(Object.keys(outlets) as OutletKey[]).map((k) => (
              <button
                key={k}
                className={`tab-btn ${outlet === k ? "active" : ""}`}
                onClick={() => setOutlet(k)}
              >
                {k === "mgroad" ? "MG Road" : k === "koorkenchery" ? "Koorkenchery" : "Ayyanthole"}
              </button>
            ))}
          </div>
          <div className="outlet-content">
            <div className="outlet-info">
              <h3>{o.title}</h3>
              <div className="outlet-detail"><i className="fas fa-map-marker-alt"></i> {o.address}</div>
              <div className="outlet-detail"><i className="fas fa-phone"></i> {o.phone}</div>
              <div className="outlet-detail"><i className="fas fa-clock"></i> {o.hours}</div>
              <a className="btn-call" href={`tel:${o.phone}`}><i className="fas fa-phone"></i>Call Now</a>
            </div>
            <div className="map-container">
              <iframe title={o.title} src={o.map} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="reviews-section">
        <div className="container">
          <h2 className="section-title">What Our Guests Say</h2>
          <p className="section-sub">Voices from Our Tables</p>
          <div className="reviews-container">
            {reviews.map((r, i) => (
              <div className="review-card" key={i}>
                <div className="reviewer-profile">
                  <div className="reviewer-img" style={{ background: r.color }}>{r.name[0]}</div>
                  <div>
                    <div className="reviewer-name">{r.name}</div>
                    <div className="reviewer-meta">
                      <i className="fab fa-google"></i> {r.source} &middot; {r.branch}
                    </div>
                    <div className="stars">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <i key={j} className="fas fa-star"></i>
                      ))}
                      {Array.from({ length: 5 - r.rating }).map((_, j) => (
                        <i key={`e${j}`} className="far fa-star" style={{ opacity: 0.35 }}></i>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-sub">Reach Any of Our Three Outlets</p>

          <div className="contact-grid">
            {contactInfo.map((c) => (
              <div className="contact-card" key={c.key}>
                <h3>{c.name}</h3>
                <div className="contact-row"><i className="fas fa-map-marker-alt"></i><span>{c.address}</span></div>
                <div className="contact-row"><i className="fas fa-phone"></i><a href={`tel:${c.phoneRaw}`}>{c.phone}</a></div>
                <div className="contact-row"><i className="fas fa-clock"></i><span>{c.hours}</span></div>
                <div className="contact-actions">
                  <a className="c-btn primary" href={`tel:${c.phoneRaw}`}><i className="fas fa-phone"></i>Call</a>
                  <a className="c-btn" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${c.whatsapp}`}><i className="fab fa-whatsapp"></i>WhatsApp</a>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-social">
            <a href="https://instagram.com/kanarykafe" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
              <span>@kanarykafe</span>
            </a>
            <a href="mailto:info@kanaryrestaurant.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
              <span>info@kanaryrestaurant.com</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Kanary Restaurant Thrissur &nbsp;·&nbsp; All Rights Reserved</p>
      </footer>
    </>
  );
}


const reviews = [
  {
    name: "Varghese Paul Thattil",
    branch: "MG Road",
    source: "Google",
    rating: 5,
    color: "var(--primary)",
    text: '"It\'s a nice place with good ambience. You\'ll get service around 1 AM midnight — no other place in Thrissur city is open till 1 AM. Food is tasty, quality is good, and the service persons are very friendly."',
  },
  {
    name: "Cyriac George",
    branch: "MG Road",
    source: "Google",
    rating: 5,
    color: "#7a8a6a",
    text: '"Nice late-night cafe in Thrissur, and the quality of the products is really high. Loved their good behaviour — especially the Lakshadweep bro."',
  },
  {
    name: "Nidhiya Joy",
    branch: "Ayyanthole",
    source: "Google",
    rating: 4,
    color: "#7a6a5a",
    text: '"We had lunch here — ordered chicken dum biriyani and meals. Food was nice. Food: 4 · Service: 4 · Atmosphere: 4."',
  },
];

const contactInfo = [
  {
    key: "mgroad",
    name: "Kanary Restaurant — MG Road",
    address: "Brahmaswom Madam Building, MG Road, Poothole, Thrissur, Kerala 680001",
    phone: "+91 70456 71111",
    phoneRaw: "+917045671111",
    whatsapp: "917045671111",
    hours: "08:00 AM – 01:00 AM (Daily)",
  },
  {
    key: "koorkenchery",
    name: "Kanary Restaurant — Koorkenchery",
    address: "39/2634-A, AMY Tower, Koorkenchery, Thrissur, Kerala 680007",
    phone: "+91 70456 73333",
    phoneRaw: "+917045673333",
    whatsapp: "917045673333",
    hours: "11:30 AM – 11:45 PM (Daily)",
  },
  {
    key: "ayyanthole",
    name: "Kanary Feast Restaurant — Ayyanthole",
    address: "Bus Stop, Civil Line Rd, Ayyanthole, Thrissur, Kerala 680003",
    phone: "+91 70456 72222",
    phoneRaw: "+917045672222",
    whatsapp: "917045672222",
    hours: "09:00 AM – 11:00 PM (Daily)",
  },
];


const css = `
:root {
  --primary: #c8a96e; --primary-hover: #b8924e;
  --dark: #111111; --dark2: #1a1a1a; --dark3: #222222;
  --surface: #1e1e1e; --surface2: #252525;
  --cream: #f0ebe0; --text: #d4cfc5; --text-muted: #888880;
  --border: #333330; --silver: #c0bdb6;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background-color: var(--dark); color: var(--text); font-family: 'Jost', sans-serif; font-weight: 300; line-height: 1.7; }
header { background: rgba(17,17,17,0.97); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 1000; }
.navbar { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 10px 28px; }
.logo-container { display: flex; align-items: center; text-decoration: none; }
.logo-img { height: 52px; width: auto; object-fit: contain; filter: brightness(1.05) contrast(1.05); }
.nav-links { display: flex; list-style: none; gap: 36px; }
.nav-links a { text-decoration: none; color: var(--silver); font-weight: 400; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; transition: color 0.3s; }
.nav-links a:hover { color: var(--primary); }
.hours-banner { background: var(--dark3); border-bottom: 1px solid var(--border); color: var(--text-muted); text-align: center; padding: 12px; font-size: 12.5px; letter-spacing: 1px; }
.hours-banner i { color: var(--primary); margin-right: 8px; }

/* HERO with slideshow */
.hero { position: relative; height: 80vh; min-height: 560px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 40px 20px; overflow: hidden; background: var(--dark2); }
.hero-slides { position: absolute; inset: 0; }
.hero-slide { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: 0; transform: scale(1.08); transition: opacity 1.4s ease, transform 6s ease; }
.hero-slide.is-active { opacity: 1; transform: scale(1); }
.hero-slide.is-logo { background: var(--dark2); display: flex; align-items: center; justify-content: center; }
.hero-slide-logo { max-height: 60%; max-width: 70%; width: auto; filter: drop-shadow(0 0 40px rgba(200,169,110,0.25)); }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.35) 40%, rgba(17,17,17,0.85) 100%); pointer-events: none; }
.hero-content { position: relative; z-index: 2; }
.hero-divider { width: 1px; height: 60px; background: linear-gradient(to bottom, transparent, var(--primary), transparent); margin: 24px auto; }
.hero-tagline { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 32px; color: var(--primary); letter-spacing: 2px; }
.hero-sub { font-size: 12px; letter-spacing: 5px; text-transform: uppercase; color: var(--cream); margin-top: 10px; }
.hero-dots { position: absolute; bottom: 28px; left: 0; right: 0; z-index: 3; display: flex; justify-content: center; gap: 10px; }
.hero-dot { width: 28px; height: 3px; background: rgba(255,255,255,0.3); border: none; padding: 0; cursor: pointer; transition: background 0.3s; }
.hero-dot.is-active { background: var(--primary); }

.container { max-width: 1200px; margin: 0 auto; padding: 80px 28px; }
.section-title { text-align: center; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 38px; color: var(--cream); margin-bottom: 12px; letter-spacing: 1px; }
.section-sub { text-align: center; font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: var(--primary); margin-bottom: 48px; }

.outlet-tabs { display: flex; justify-content: center; margin-bottom: 36px; border: 1px solid var(--border); border-radius: 4px; overflow: hidden; width: fit-content; margin-left: auto; margin-right: auto; }
.tab-btn { padding: 11px 28px; border: none; background: transparent; color: var(--text-muted); font-family: inherit; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; border-right: 1px solid var(--border); }
.tab-btn:last-child { border-right: none; }
.tab-btn.active, .tab-btn:hover { background: var(--primary); color: var(--dark); }
.outlet-content { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; background: var(--surface); padding: 36px; border: 1px solid var(--border); border-radius: 4px; }
.outlet-info { display: flex; flex-direction: column; justify-content: center; }
.outlet-info h3 { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 400; color: var(--cream); margin-bottom: 20px; }
.outlet-detail { margin-bottom: 14px; font-size: 14px; color: var(--text); }
.outlet-detail i { width: 22px; color: var(--primary); }
.btn-call { display: inline-block; background: transparent; color: var(--primary); text-decoration: none; padding: 12px 28px; border: 1px solid var(--primary); font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin-top: 16px; transition: all 0.3s; width: fit-content; }
.btn-call:hover { background: var(--primary); color: var(--dark); }
.btn-call i { margin-right: 8px; }
.map-container iframe { width: 100%; height: 350px; border: 0; filter: grayscale(60%) contrast(1.1); }

.reviews-section { background: var(--dark3); }
.reviews-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.review-card { background: var(--surface); padding: 28px; border: 1px solid var(--border); border-top: 2px solid var(--primary); }
.reviewer-profile { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.reviewer-img { width: 42px; height: 42px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: 500; color: var(--dark); font-family: 'Cormorant Garamond', serif; font-size: 18px; }
.reviewer-name { font-size: 14px; color: var(--cream); font-weight: 500; }
.stars { color: var(--primary); margin-bottom: 10px; font-size: 13px; }
.review-text { font-size: 13.5px; color: var(--text-muted); font-style: italic; line-height: 1.7; }
.reviewer-meta { font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--text-muted); margin: 2px 0 6px; }
.reviewer-meta i { color: var(--primary); margin-right: 6px; }

.contact-section { background: var(--dark2); }
.contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 22px; margin-bottom: 36px; }
.contact-card { background: var(--surface); border: 1px solid var(--border); border-top: 2px solid var(--primary); padding: 28px; display: flex; flex-direction: column; gap: 12px; transition: transform 0.3s, border-color 0.3s; }
.contact-card:hover { transform: translateY(-3px); border-color: var(--primary); }
.contact-card h3 { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; color: var(--cream); margin-bottom: 4px; }
.contact-row { display: flex; gap: 12px; align-items: flex-start; font-size: 13.5px; color: var(--text); line-height: 1.55; }
.contact-row i { color: var(--primary); width: 18px; margin-top: 4px; flex-shrink: 0; }
.contact-row a { color: var(--text); text-decoration: none; transition: color 0.2s; }
.contact-row a:hover { color: var(--primary); }
.contact-actions { display: flex; gap: 10px; margin-top: 8px; }
.c-btn { flex: 1; text-align: center; text-decoration: none; padding: 11px 14px; font-size: 11.5px; letter-spacing: 2px; text-transform: uppercase; border: 1px solid var(--border); color: var(--text); transition: all 0.3s; }
.c-btn i { margin-right: 8px; }
.c-btn:hover { border-color: var(--primary); color: var(--primary); }
.c-btn.primary { background: var(--primary); color: var(--dark); border-color: var(--primary); }
.c-btn.primary:hover { background: transparent; color: var(--primary); }
.contact-social { display: flex; justify-content: center; gap: 32px; flex-wrap: wrap; padding-top: 24px; border-top: 1px solid var(--border); }
.contact-social a { color: var(--text-muted); text-decoration: none; font-size: 13px; letter-spacing: 1.5px; transition: color 0.3s; }
.contact-social a i { color: var(--primary); margin-right: 8px; font-size: 16px; }
.contact-social a:hover { color: var(--primary); }

footer { background: #0c0c0c; border-top: 1px solid var(--border); color: var(--text-muted); text-align: center; padding: 32px; font-size: 12px; letter-spacing: 1.5px; }

@media (max-width: 768px) {
  .outlet-content { grid-template-columns: 1fr; }
  .nav-links { display: none; }
  .hero-tagline { font-size: 22px; }
  .contact-social { gap: 16px; flex-direction: column; align-items: center; }
}
`;

