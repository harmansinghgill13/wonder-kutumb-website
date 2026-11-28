import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  MapPin, Route, Home, ShieldCheck, Star, BadgeCheck, Factory, X,
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const R = "#AE2426";
const R_DARK = "#8B1C1E";
const BG = "#FFFFFF";
const BG2 = "#F8F6F4";
const BG3 = "#F2EFEC";
const INK = "#0F0F0F";
const INK2 = "#3A3A3A";
const INK3 = "#7A7A7A";
const BORDER = "rgba(174,36,38,0.15)";
const LOGO = "https://kevnitserver.com/projects/wonder-kutumb/kutumb-logo.png";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
// Links with `to` use React Router <Link>, links with `href` use plain <a>
const NAV_LINKS = [
  { label: "Home",        href: "#home" },
  { label: "About",       to: "/about" },        // ← React Router route
  { label: "Overview",    to: "/overview" },
  { label: "Floor Plans", to: "/floorplans" },
  { label: "Amenities",   to: "/amenities" },
  { label: "Location",    to: "/location" },
  { label: "Gallery",     to: "/gallery" },
  { label: "Pricing",     to: "/pricing" },
  { label: "Status",      to: "/construction" },
  { label: "Reviews",     to: "/testimonials" },
  { label: "FAQs",        to: "/faqs" },
  { label: "Contact",     to: "/contact" },
];

const HERO_SLIDES = [
  "https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg",
  "https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg",
  "https://kevnitserver.com/projects/wonder-kutumb/heroslider3.jpg.jpeg",
];

const HIGHLIGHTS = [
  { Icon: MapPin,      title: "Prime Location",  desc: "Neemrana" },
  { Icon: Route,       title: "Near NH-48",       desc: "Delhi–Jaipur Highway" },
  { Icon: Home,        title: "1 & 2 BHK",        desc: "Spacious Apartments" },
  { Icon: ShieldCheck, title: "Gated Community",  desc: "24×7 Security" },
  { Icon: Star,        title: "Modern Clubhouse", desc: "Lifestyle Amenities" },
  { Icon: BadgeCheck,  title: "RERA Approved",    desc: "Certified Project" },
  { Icon: Factory,     title: "Near RIICO",       desc: "Japanese Industrial Zone" },
];

const AMENITIES = [
  { label: "Open Kids Play Area",    img: "https://images.unsplash.com/photo-1575783970733-1aaedde1db74?w=600&q=80" },
  { label: "Aerobics / Yoga",  img: "yoga.png" },
  { label: "Senior Citizen Area", img: "/senior%20citizen%20area.png" },
  { label: "Jogging Track",    img: "/jogging%20track.png" },
  { label: "Outdoor Gym",      img: "outdoor%20gym.png" },
  { label: "Convenience Store",img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80" },
];

const LAYOUTS = [
  { img: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout.png",      label: "Master Layout" },
  { img: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-1bhk.png", label: "1 BHK Plan" },
  { img: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-2bhk.png", label: "2 BHK Plan" },
];

const FOOTER_LINKS = [
  { label: "About",       to: "/about" },
  { label: "Overview",    to: "/overview" },
  { label: "Amenities",   to: "/amenities" },
  { label: "Floor Plans", to: "/floorplans" },
  { label: "Location",    to: "/location" },
  { label: "Gallery",     to: "/gallery" },
  { label: "Pricing",     to: "/pricing" },
  { label: "FAQs",        to: "/faqs" },
  { label: "Contact",     to: "/contact" },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCounter(target, inView, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

// ─── REVEAL ───────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "", direction = "up" }) {
  const [ref, inView] = useInView();
  const transforms = {
    up: "translateY(44px)", down: "translateY(-44px)",
    left: "translateX(-44px)", right: "translateX(44px)",
  };
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "none" : (transforms[direction] || transforms.up),
      transition: `opacity 0.85s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.85s cubic-bezier(.22,1,.36,1) ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: 18 }}>
      <div style={{ height: 1, width: 32, background: R }} />
      <span style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>{children}</span>
      <div style={{ height: 1, width: 32, background: R }} />
    </div>
  );
}

// ─── NAV ITEM — smartly picks <Link> or <a> ───────────────────────────────────
function NavItem({ link, solid, onClick }) {
  const baseStyle = {
    color: solid ? INK2 : "rgba(255,255,255,0.9)",
    textDecoration: "none", fontSize: 11.5, fontWeight: 500,
    letterSpacing: "0.05em", padding: "6px 9px", borderRadius: 6,
    textTransform: "uppercase", transition: "color 0.25s, background 0.25s",
    display: "block", fontFamily: "'DM Sans',sans-serif",
  };
  const onEnter = (e) => { e.target.style.color = R; e.target.style.background = "rgba(174,36,38,0.07)"; };
  const onLeave = (e) => { e.target.style.color = solid ? INK2 : "rgba(255,255,255,0.9)"; e.target.style.background = "transparent"; };

  // React Router Link for page routes (e.g. /about)
  if (link.to) {
    return (
      <Link to={link.to} style={baseStyle} onClick={onClick}
        onMouseEnter={onEnter} onMouseLeave={onLeave}>
        {link.label}
      </Link>
    );
  }
  // Plain anchor for hash links (e.g. #contact)
  return (
    <a href={link.href} style={baseStyle} onClick={onClick}
      onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {link.label}
    </a>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ scrollY }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = scrollY > 60;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: solid ? "rgba(255,255,255,0.97)" : "transparent",
      backdropFilter: solid ? "blur(16px)" : "none",
      borderBottom: solid ? `1px solid ${BORDER}` : "none",
      boxShadow: solid ? "0 2px 24px rgba(0,0,0,0.06)" : "none",
      transition: "all 0.5s cubic-bezier(.22,1,.36,1)",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>

        {/* Logo → home */}
        <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain" }}
            onError={(e) => { e.target.style.display = "none"; }} />
        </Link>

        {/* Desktop links */}
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <NavItem link={l} solid={solid} />
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <a href="/contact" className="nav-cta" style={{
          background: R, color: "#fff", textDecoration: "none", padding: "9px 22px",
          borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700,
          fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase",
          whiteSpace: "nowrap", transition: "all 0.3s",
          boxShadow: `0 4px 16px rgba(174,36,38,0.3)`,
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }}
          className="hamburger">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{ background: "rgba(255,255,255,0.99)", backdropFilter: "blur(20px)", padding: "1rem 2rem 2rem", borderTop: `1px solid ${BORDER}`, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}>
          {NAV_LINKS.map((l) => (
            <div key={l.label} style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
              <NavItem link={l} solid={true} onClick={() => setMenuOpen(false)} />
            </div>
          ))}
        </div>
      )}

      <style>{`@media(max-width:960px){.desktop-nav{display:none!important}.nav-cta{display:none!important}.hamburger{display:block!important}}`}</style>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(true);
  const [ready, setReady] = useState(false);
  const goTo = useCallback((idx) => { setCurrent(idx); setZoomed(false); setTimeout(() => setZoomed(true), 50); }, []);
  useEffect(() => {
    setReady(true);
    const iv = setInterval(() => {
      setCurrent((c) => { const n = (c + 1) % HERO_SLIDES.length; setZoomed(false); setTimeout(() => setZoomed(true), 50); return n; });
    }, 6000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="home" style={{ position: "relative", width: "100%", height: "100vh", minHeight: 620, overflow: "hidden" }}>
      {HERO_SLIDES.map((src, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, opacity: i === current ? 1 : 0, transition: "opacity 1.8s cubic-bezier(.4,0,.2,1)", zIndex: 1 }}>
          <div style={{
            position: "absolute", inset: "-8%",
            backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center",
            transform: (i === current && zoomed) ? "scale(1.08)" : "scale(1)",
            transition: "transform 7s cubic-bezier(.25,.46,.45,.94)", willChange: "transform",
          }} />
        </div>
      ))}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, background: "linear-gradient(160deg,rgba(0,0,0,0.68) 0%,rgba(0,0,0,0.40) 55%,rgba(174,36,38,0.22) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, zIndex: 4 }} />

      <div style={{ position: "absolute", inset: 0, zIndex: 3, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 1.5rem 0" }}>
        <div style={{ maxWidth: 900, width: "100%" }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.1s", marginBottom: 28 }}>
            <img src={LOGO} alt="Wonder Kutumb" style={{ height: 72, objectFit: "contain", filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.5))" }} onError={(e) => e.target.style.display = "none"} />
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.25s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.88)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Where Families Grow Together
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(38px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.38s" }}>
            <h1 style={{ color: "#ffffff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,5.5vw,66px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 26px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Premium 1 & 2 BHK Flats<br />
              <span style={{ color: R }}>in Neemrana</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(38px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.52s" }}>
            <p style={{ color: "rgba(255,255,255,0.78)", fontSize: "clamp(13px,1.6vw,16px)", lineHeight: 1.85, maxWidth: 660, margin: "0 auto 38px", fontFamily: "'DM Sans',sans-serif" }}>
              Welcome to Wonder Kutumb — a premium residential project in Neemrana offering thoughtfully designed apartments near Raath International School, Neemrana. Modern amenities, secure living, and excellent connectivity to NH-48 and RIICO's Japanese Zone.
            </p>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "scale(1)" : "scale(0.93)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.65s", display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: R, color: "#fff", textDecoration: "none", padding: "15px 38px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 32px rgba(174,36,38,0.5)`, transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.06) translateY(-2px)"; e.currentTarget.style.background = R_DARK; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.background = R; }}
            >Book Site Visit</a>
            <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", color: "#ffffff", textDecoration: "none", padding: "14px 38px", borderRadius: 50, border: "1.5px solid rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.2)"; e.currentTarget.style.transform = "scale(1.04)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "none"; }}
            >Enquire Now</a>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", zIndex: 5, display: "flex", gap: 10 }}>
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{ width: i === current ? 30 : 8, height: 8, borderRadius: 4, border: "none", cursor: "pointer", background: i === current ? R : "rgba(255,255,255,0.4)", transition: "all 0.4s ease", padding: 0 }} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 36, right: 36, zIndex: 5, opacity: 0.65, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <span style={{ color: "white", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", writingMode: "vertical-rl" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom,${R},transparent)`, animation: "scrollPulse 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

// ─── HIGHLIGHTS ───────────────────────────────────────────────────────────────
function HighlightsSection() {
  return (
    <section id="highlights" style={{ background: BG, padding: "100px 2rem", borderBottom: `1px solid rgba(174,36,38,0.08)` }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Why Wonder Kutumb</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Highlights</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {HIGHLIGHTS.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <div style={{ background: BG, border: `1px solid rgba(174,36,38,0.12)`, borderRadius: 16, padding: "36px 28px", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", cursor: "default", position: "relative", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.38)`; e.currentTarget.style.boxShadow = `0 24px 60px rgba(174,36,38,0.12),0 2px 16px rgba(0,0,0,0.06)`; e.currentTarget.querySelector(".hbar").style.opacity = "1"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.12)`; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.querySelector(".hbar").style.opacity = "0"; }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
                  <Icon size={26} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 600, margin: "0 0 8px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, margin: 0, lineHeight: 1.6 }}>{desc}</p>
                <div className="hbar" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, opacity: 0, transition: "opacity 0.3s" }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHY INVEST ───────────────────────────────────────────────────────────────
function WhyInvestSection() {
  const [ref, inView] = useInView();
  const [railOpen, setRailOpen] = useState(false);
  const c1 = useCounter(8, inView);
  const c2 = useCounter(20, inView);
  const c3 = useCounter(98, inView);
  const c4 = useCounter(2025, inView, 1500);

  useEffect(() => {
    if (!railOpen) return;
    const close = (e) => { if (e.key === "Escape") setRailOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [railOpen]);
  return (
    <section id="about" style={{ background: BG2, padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle,rgba(174,36,38,0.06) 0%,transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="invest-grid">
          <Reveal direction="left">
            <div>
              <SectionLabel>Investment Opportunity</SectionLabel>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,48px)", fontWeight: 700, margin: "0 0 28px", lineHeight: 1.2 }}>
                Why Invest in<br /><span style={{ color: R }}>Neemrana?</span>
              </h2>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.9, marginBottom: 22 }}>
                Neemrana is rapidly emerging as a real estate hotspot driven by industrial growth, proximity to Delhi NCR, and increasing demand for residential housing. The town hosts Japan's largest industrial township outside Japan — making it a global economic hub.
              </p>
              <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 38 }}>
                Property prices remain highly affordable compared to Gurugram and Bhiwadi, making Wonder Kutumb an excellent long-term investment with strong appreciation potential.
              </p>
              <a href="/location" style={{ display: "inline-flex", alignItems: "center", gap: 10, color: R, textDecoration: "none", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", borderBottom: `1.5px solid rgba(174,36,38,0.3)`, paddingBottom: 4, transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.gap = "16px"; e.currentTarget.style.borderBottomColor = R; }}
                onMouseLeave={(e) => { e.currentTarget.style.gap = "10px"; e.currentTarget.style.borderBottomColor = "rgba(174,36,38,0.3)"; }}
              >Explore Location →</a>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <div ref={ref}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                {[
                  { num: c1, suffix: "+", label: "Acres" },
                  { num: c2, suffix: "+", label: "Years Trust" },
                  { num: c3, suffix: "%", label: "Satisfaction" },
                  { num: c4, suffix: "",  label: "RERA" },
                ].map((s) => (
                  <div key={s.label} style={{ background: BG, border: `1px solid rgba(174,36,38,0.12)`, borderRadius: 16, padding: "36px 24px", textAlign: "center", transition: "all 0.3s", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = `rgba(174,36,38,0.04)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = BG; e.currentTarget.style.borderColor = `rgba(174,36,38,0.12)`; e.currentTarget.style.transform = "none"; }}
                  >
                    <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,4vw,50px)", fontWeight: 700, lineHeight: 1 }}>{s.num}{s.suffix}</div>
                    <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, marginTop: 10, letterSpacing: "0.05em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              {/* Rapid Rail card — clickable lightbox */}
              <div onClick={() => setRailOpen(true)} style={{ borderRadius: 20, overflow: "hidden", position: "relative", height: 200, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", border: `2px solid rgba(174,36,38,0.2)`, cursor: "pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.border = `2px solid rgba(174,36,38,0.55)`; e.currentTarget.querySelector(".rail-img").style.transform = "scale(1.05)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.border = `2px solid rgba(174,36,38,0.2)`; e.currentTarget.querySelector(".rail-img").style.transform = "scale(1)"; }}
              >
                <img className="rail-img" src="/image.png" alt="Rapid Rail Neemrana" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", transition: "transform 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.1) 100%)" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "20px 22px" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: R }} />
                    <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase" }}>Upcoming Infrastructure</span>
                  </div>
                  <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 700, lineHeight: 1.2, marginBottom: 6 }}>Rapid Rail Connectivity</div>
                  <div style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, lineHeight: 1.6 }}>Delhi–Alwar RRTS · Tap to view full image</div>
                </div>
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "4px 10px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>View Full</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.invest-grid{grid-template-columns:1fr!important;gap:48px!important}}`}</style>

      {/* Lightbox */}
      {railOpen && (
        <div onClick={() => setRailOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", animation: "lbFadeIn 0.25s ease" }}>
          <button onClick={() => setRailOpen(false)} style={{ position: "absolute", top: 20, right: 24, background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
            onMouseEnter={(e) => e.currentTarget.style.background = R}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
          ><X size={20} color="#fff" /></button>
          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: "90vw", maxHeight: "90vh", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <img src="/image.png" alt="Rapid Rail Neemrana" style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 12, boxShadow: "0 32px 80px rgba(0,0,0,0.8)", display: "block" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 600, marginBottom: 4 }}>Rapid Rail Connectivity</div>
              <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}>Delhi–Alwar RRTS · Neemrana</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── OVERVIEW ─────────────────────────────────────────────────────────────────
const OVERVIEW_ITEMS = [
  { title: "Exterior & Park View",  subtitle: "Breathtaking Landscapes", desc: "Lush green spaces, landscaped gardens, and open-air corridors designed to bring nature into everyday living at Wonder Kutumb.", img: "https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png", tag: "Exterior" },
  { title: "Interiors",     subtitle: "Modern Living Spaces",     desc: "Spacious, light-filled apartments crafted with contemporary finishes, high ceilings, vitrified tiles, and intelligent space planning.", img: "/apartment_interior.jpeg", tag: "Interior" },
  { title: "World-Class Amenities", subtitle: "Lifestyle Redefined",      desc: "Outdoor gym, jogging track, Open kids play area, aerobics & yoga zone, senior citizen area, and convenience store — everything your family deserves.", img: "/jogging%20track.png", tag: "Amenities" },
];

function OverviewSection() {
  return (
    <section id="overview" style={{ background: BG, padding: "100px 0" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 2rem" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>Explore the Project</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Overview</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 90 }}>
          {OVERVIEW_ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={0.05}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="ov-row">
                {i % 2 === 0 && <OvImg item={item} />}
                <OvText item={item} />
                {i % 2 !== 0 && <OvImg item={item} />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.ov-row{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  );
}

function OvImg({ item }) {
  return (
    <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "16/10", position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.1)" }}>
      <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s cubic-bezier(.22,1,.36,1)", display: "block" }}
        onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
        onMouseLeave={(e) => e.target.style.transform = "none"}
      />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top,rgba(0,0,0,0.25),transparent)" }} />
      <div style={{ position: "absolute", top: 16, left: 16, background: R, borderRadius: 30, padding: "5px 16px", color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>{item.tag}</div>
    </div>
  );
}

function OvText({ item }) {
  return (
    <div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
        <div style={{ width: 24, height: 2, background: R }} />
        <span style={{ color: R, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{item.tag}</span>
      </div>
      <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, margin: "0 0 12px", lineHeight: 1.2 }}>{item.title}</h3>
      <p style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontStyle: "italic", fontSize: 15, margin: "0 0 20px" }}>{item.subtitle}</p>
      <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.9, margin: "0 0 28px" }}>{item.desc}</p>
      <a href="/overview" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: R, textDecoration: "none", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", transition: "gap 0.3s" }}
        onMouseEnter={(e) => e.currentTarget.style.gap = "14px"}
        onMouseLeave={(e) => e.currentTarget.style.gap = "8px"}
      >Learn More →</a>
    </div>
  );
}

// ─── FLOOR PLANS ──────────────────────────────────────────────────────────────
function LayoutsSection() {
  const [active, setActive] = useState(0);
  return (
    <section id="floorplans" style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Floor Plans</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Layout</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48, flexWrap: "wrap" }}>
          {LAYOUTS.map((l, i) => (
            <button key={l.label} onClick={() => setActive(i)} style={{ background: active === i ? R : BG, border: active === i ? "none" : `1px solid ${BORDER}`, color: active === i ? "#fff" : INK2, padding: "10px 28px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.3s", letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: active === i ? `0 6px 20px rgba(174,36,38,0.3)` : "0 2px 8px rgba(0,0,0,0.06)" }}>
              {l.label}
            </button>
          ))}
        </div>
        <Reveal key={active}>
          <div style={{ borderRadius: 20, overflow: "hidden", border: `1px solid ${BORDER}`, boxShadow: "0 24px 60px rgba(0,0,0,0.08)" }}>
            <img src={LAYOUTS[active].img} alt={LAYOUTS[active].label} style={{ width: "100%", display: "block", objectFit: "contain", maxHeight: 600, background: "#fff" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── AMENITIES ────────────────────────────────────────────────────────────────
function AmenitiesSection() {
  return (
    <section id="amenities" style={{ background: BG, padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: "-20%", left: "-10%", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle,rgba(174,36,38,0.05) 0%,transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Lifestyle & Comfort</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              World-Class <span style={{ color: R }}>Amenities</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, marginTop: 16, maxWidth: 560, margin: "16px auto 0" }}>
              Every detail at Wonder Kutumb is crafted to elevate your everyday living experience.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {AMENITIES.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.06}>
              <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", aspectRatio: "4/3", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", cursor: "default" }}
                onMouseEnter={(e) => { e.currentTarget.querySelector(".am-img").style.transform = "scale(1.07)"; e.currentTarget.querySelector(".am-overlay").style.opacity = "1"; e.currentTarget.querySelector(".am-label").style.transform = "translateY(0)"; }}
                onMouseLeave={(e) => { e.currentTarget.querySelector(".am-img").style.transform = "scale(1)"; e.currentTarget.querySelector(".am-overlay").style.opacity = "0.7"; e.currentTarget.querySelector(".am-label").style.transform = "translateY(4px)"; }}
              >
                <img className="am-img" src={a.img} alt={a.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
                <div className="am-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.72) 0%,rgba(0,0,0,0.1) 60%,transparent 100%)", opacity: 0.7, transition: "opacity 0.4s" }} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                <div className="am-label" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px", transform: "translateY(4px)", transition: "transform 0.4s cubic-bezier(.22,1,.36,1)" }}>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, display: "block", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>{a.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA BAND ─────────────────────────────────────────────────────────────────
function CTABand() {
  return (
    <section style={{ background: R, padding: "80px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "140%", height: "140%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 700, margin: "0 0 20px" }}>Your Dream Home Awaits</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 38 }}>
            Join hundreds of happy families who chose Wonder Kutumb as their forever home. Limited units available — act now.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" style={{ display: "inline-block", background: "#fff", color: R, textDecoration: "none", padding: "15px 40px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >Book Site Visit</a>
            
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Contact <span style={{ color: R }}>Us</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }} className="contact-grid">
          <Reveal direction="left">
            <div>
              <img src={LOGO} alt="Wonder Kutumb" style={{ height: 52, objectFit: "contain", marginBottom: 24 }} onError={(e) => e.target.style.display = "none"} />
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>Located in Neemrana, Rajasthan — near Raath International School, NH-48, and the RIICO Industrial Area.</p>
              {[
                { Icon: MapPin,      label: "Address", val: "Neemrana, Rajasthan 301705" },
                { Icon: ShieldCheck, label: "Phone",   val: "+91 99280 54022" },
                { Icon: BadgeCheck,  label: "Email",   val: "saagarbuildestate@gmail.com" },
              ].map((c) => (
                <div key={c.label} style={{ display: "flex", gap: 16, marginBottom: 22, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `rgba(174,36,38,0.08)`, border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <c.Icon size={18} color={R} strokeWidth={1.7} />
                  </div>
                  <div>
                    <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{c.label}</div>
                    <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: `rgba(174,36,38,0.1)`, margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BadgeCheck size={36} color={R} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 28, margin: "0 0 12px" }}>Thank You!</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif" }}>We'll get in touch with you shortly.</p>
              </div>
            ) : (
              <div style={{ background: BG, borderRadius: 20, padding: "40px 36px", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", border: `1px solid ${BORDER}` }}>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, margin: "0 0 28px" }}>Send an Enquiry</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { field: "name",  placeholder: "Your Full Name", type: "text" },
                    { field: "phone", placeholder: "Mobile Number",  type: "tel" },
                    { field: "email", placeholder: "Email Address",  type: "email" },
                  ].map(({ field, placeholder, type }) => (
                    <input key={field} type={type} required placeholder={placeholder} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      style={{ background: BG2, border: `1px solid rgba(174,36,38,0.2)`, borderRadius: 10, padding: "13px 16px", color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15, outline: "none", transition: "border-color 0.3s" }}
                      onFocus={(e) => e.target.style.borderColor = R}
                      onBlur={(e) => e.target.style.borderColor = "rgba(174,36,38,0.2)"}
                    />
                  ))}
                  <textarea placeholder="Your Message (optional)" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ background: BG2, border: `1px solid rgba(174,36,38,0.2)`, borderRadius: 10, padding: "13px 16px", resize: "vertical", color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15, outline: "none", transition: "border-color 0.3s" }}
                    onFocus={(e) => e.target.style.borderColor = R}
                    onBlur={(e) => e.target.style.borderColor = "rgba(174,36,38,0.2)"}
                  />
                  <button onClick={() => setSubmitted(true)} style={{ background: R, color: "#fff", border: "none", padding: "15px 32px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s", width: "100%", boxShadow: `0 8px 24px rgba(174,36,38,0.3)` }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
                  >Send Enquiry</button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: INK, color: "#fff", padding: "60px 2rem 28px" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ height: 2, background: `linear-gradient(90deg,transparent,${R},transparent)`, marginBottom: 56 }} />
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="footer-grid">
          <div>
            <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain", marginBottom: 20 }} onError={(e) => e.target.style.display = "none"} />
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, maxWidth: 300 }}>Premium 1 & 2 BHK residences in Neemrana — redefining family living in Rajasthan's growth corridor.</p>
          </div>
          {[
            { title: "Quick Links", links: FOOTER_LINKS.slice(0, 5) },
            { title: "More",        links: FOOTER_LINKS.slice(5) },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 22, fontWeight: 600 }}>{col.title}</div>
              {col.links.map((l) => (
                <Link key={l.label} to={l.to} style={{ display: "block", color: "rgba(255,255,255,0.42)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, textDecoration: "none", marginBottom: 11, transition: "color 0.2s, padding-left 0.2s" }}
                  onMouseEnter={(e) => { e.target.style.color = "#fff"; e.target.style.paddingLeft = "6px"; }}
                  onMouseLeave={(e) => { e.target.style.color = "rgba(255,255,255,0.42)"; e.target.style.paddingLeft = "0"; }}
                >{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, margin: 0 }}>© 2026 Wonder Kutumb. All rights reserved. | RERA Approved</p>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {["Privacy Policy","Terms & Conditions","RERA Disclaimer"].map((l) => (
              <a key={l} href="#" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => e.target.style.color = R}
                onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.25)"}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
    </footer>
  );
}

// ─── FLOATING BUTTON ──────────────────────────────────────────────────────────
function FloatingButton() {
  const [hovered, setHovered] = useState(false);
  return (
    <a href="https://kevnitserver.com/projects/wonder-kutumb/Brochure-kutumb.pdf" target="_blank" rel="noreferrer"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed", bottom: 32, right: 32, zIndex: 999,
        display: "flex", alignItems: "center", gap: hovered ? 10 : 0,
        background: R, color: "#fff", textDecoration: "none",
        padding: "14px 20px", borderRadius: 50,
        fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13,
        letterSpacing: "0.05em", textTransform: "uppercase",
        boxShadow: hovered ? `0 0 0 4px rgba(174,36,38,0.15),0 16px 48px rgba(174,36,38,0.5)` : `0 8px 32px rgba(174,36,38,0.4)`,
        transform: hovered ? "scale(1.05) translateY(-2px)" : "scale(1)",
        transition: "all 0.35s cubic-bezier(.22,1,.36,1)",
        overflow: "hidden", maxWidth: hovered ? 240 : 52, whiteSpace: "nowrap",
        animation: "floatPulse 3s ease-in-out infinite",
      }}
    >
      <span style={{ flexShrink: 0, display: "flex" }}>
        <Home size={20} color="#fff" strokeWidth={2} />
      </span>
      <span style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(-8px)", transition: "all 0.3s ease 0.05s", overflow: "hidden" }}>
        Download Brochure
      </span>
    </a>
  );
}

// ─── FLOATING VIDEO ───────────────────────────────────────────────────────────
function FloatingVideo() {
  const [open, setOpen] = useState(false);
  const fullVidRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open && fullVidRef.current) {
      fullVidRef.current.currentTime = 0;
      fullVidRef.current.play();
    }
  }, [open]);

  return (
    <>
      {/* Floating preview card */}
      <div
        className="fv-card"
        onClick={() => setOpen(true)}
        style={{
          position: "fixed", bottom: 32, left: 32, zIndex: 998,
          width: 200, borderRadius: 16, overflow: "hidden",
          boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
          cursor: "pointer", border: "2px solid rgba(255,255,255,0.18)",
          transition: "transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.45)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.32)"; }}
      >
        <video
          src="/wonderkutumb-floating-video.mp4"
          autoPlay muted loop playsInline
          style={{ width: "100%", height: 115, objectFit: "cover", display: "block" }}
        />
        {/* Gradient overlay + play button */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.08) 55%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: R, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 18px rgba(174,36,38,0.6)` }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><polygon points="6,3 20,12 6,21" /></svg>
          </div>
          <span style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Watch Video</span>
        </div>
      </div>

      {/* Fullscreen lightbox */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(0,0,0,0.93)", display: "flex", alignItems: "center", justifyContent: "center", animation: "lbFadeIn 0.22s ease" }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "min(92vw,1080px)" }}>
            <button
              onClick={() => setOpen(false)}
              style={{ position: "absolute", top: -48, right: 0, background: "transparent", border: "none", cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, opacity: 0.85, padding: 0 }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "0.85"}
            >
              <X size={18} /> Close
            </button>
            <video
              ref={fullVidRef}
              src="/wonderkutumb-floating-video.mp4"
              controls
              autoPlay
              style={{ width: "100%", maxHeight: "86vh", borderRadius: 14, display: "block", objectFit: "contain", background: "#000" }}
            />
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:480px){
          .fv-card{ width:156px !important; bottom:88px !important; left:16px !important; }
          .fv-card video{ height:88px !important; }
        }
      `}</style>
    </>
  );
}

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:#FFFFFF;color:#0F0F0F;overflow-x:hidden}
  ::-webkit-scrollbar{width:4px}
  ::-webkit-scrollbar-track{background:#f8f6f4}
  ::-webkit-scrollbar-thumb{background:#AE2426;border-radius:2px}
  @keyframes scrollPulse{0%,100%{opacity:0.4;transform:scaleY(1)}50%{opacity:1;transform:scaleY(1.15)}}
  @keyframes lbFadeIn{from{opacity:0}to{opacity:1}}
  @keyframes floatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder,textarea::placeholder{color:#aaa}
`;

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const scrollY = useScrollY();
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar scrollY={scrollY} />
      <main>
        <HeroSection />
        <HighlightsSection />
        <WhyInvestSection />
        <OverviewSection />
        <LayoutsSection />
        <AmenitiesSection />
        <CTABand />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButton />
      <FloatingVideo />
    </>
  );
}