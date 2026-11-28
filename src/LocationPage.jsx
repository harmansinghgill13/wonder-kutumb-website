import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MapPin, Route, Factory, Building2, GraduationCap,
  HeartPulse, ShoppingBag, ChevronRight, Home, Phone,
  ArrowRight, Navigation, Clock, Car, TrendingUp,
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const R      = "#AE2426";
const R_DARK = "#8B1C1E";
const BG     = "#FFFFFF";
const BG2    = "#F8F6F4";
const BG3    = "#F2EFEC";
const INK    = "#0F0F0F";
const INK2   = "#3A3A3A";
const INK3   = "#7A7A7A";
const BORDER = "rgba(174,36,38,0.15)";
const LOGO   = "https://kevnitserver.com/projects/wonder-kutumb/kutumb-logo.png";

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home",        to: "/" },
  { label: "About",       to: "/about" },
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

// ─── DATA ─────────────────────────────────────────────────────────────────────
const NEARBY = [
  {
    category: "Schools & Education",
    Icon: GraduationCap,
    color: "#1a6bb5",
    bg: "rgba(26,107,181,0.08)",
    items: [
      { name: "Raath International School", dist: "Walking Distance", highlight: true },
      { name: "St. Xavier's School",        dist: "3 km" },
    ],
    img: "/Behror.jpeg",
  },
  {
    category: "Hospitals & Healthcare",
    Icon: HeartPulse,
    color: "#16a34a",
    bg: "rgba(22,163,74,0.08)",
    items: [
      { name: "Kailash Hospital",    dist: "4 km" },
      { name: "Government Hospital", dist: "3 km" },
    ],
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&q=80",
  },
  {
    category: "Markets & Shopping",
    Icon: ShoppingBag,
    color: "#b45309",
    bg: "rgba(180,83,9,0.08)",
    items: [
      { name: "Neemrana Central Market", dist: "3 km" },
      { name: "Behror Sabzi Mandi",       dist: "15 km" },
      { name: "Daily Needs Grocery Store",dist: "1 km" },
      { name: "Neemrana Fort Market",     dist: "8 km" },
    ],
    img: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=700&q=80",
  },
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

function useInView(threshold = 0.1) {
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

function useCounter(target, inView, duration = 1800) {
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
    left: "translateX(-48px)", right: "translateX(48px)",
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

function SectionLabel({ children, light = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: 18 }}>
      <div style={{ height: 1, width: 32, background: light ? "rgba(255,255,255,0.45)" : R }} />
      <span style={{ color: light ? "rgba(255,255,255,0.7)" : R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>{children}</span>
      <div style={{ height: 1, width: 32, background: light ? "rgba(255,255,255,0.45)" : R }} />
    </div>
  );
}

// ─── NAV ITEM ─────────────────────────────────────────────────────────────────
function NavItem({ link, solid, onClick }) {
  const base = {
    color: solid ? INK2 : "rgba(255,255,255,0.9)",
    textDecoration: "none", fontSize: 11.5, fontWeight: 500,
    letterSpacing: "0.05em", padding: "6px 9px", borderRadius: 6,
    textTransform: "uppercase", transition: "color 0.25s, background 0.25s",
    display: "block", fontFamily: "'DM Sans',sans-serif",
  };
  const enter = (e) => { e.target.style.color = R; e.target.style.background = "rgba(174,36,38,0.07)"; };
  const leave = (e) => { e.target.style.color = solid ? INK2 : "rgba(255,255,255,0.9)"; e.target.style.background = "transparent"; };
  if (link.to) return <Link to={link.to} style={base} onClick={onClick} onMouseEnter={enter} onMouseLeave={leave}>{link.label}</Link>;
  return <a href={link.href} style={base} onClick={onClick} onMouseEnter={enter} onMouseLeave={leave}>{link.label}</a>;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const scrollY = useScrollY();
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
        <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain" }} onError={(e) => { e.target.style.display = "none"; }} />
        </Link>
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="lp-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="lp-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="lp-hamburger">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(255,255,255,0.99)", backdropFilter: "blur(20px)", padding: "1rem 2rem 2rem", borderTop: `1px solid ${BORDER}`, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}>
          {NAV_LINKS.map((l) => (
            <div key={l.label} style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
              <NavItem link={l} solid={true} onClick={() => setMenuOpen(false)} />
            </div>
          ))}
        </div>
      )}
      <style>{`@media(max-width:960px){.lp-desktop-nav{display:none!important}.lp-nav-cta{display:none!important}.lp-hamburger{display:block!important}}`}</style>
    </nav>
  );
}

// ─── 1. BANNER ────────────────────────────────────────────────────────────────
function Banner() {
  const [ready, setReady] = useState(false);
  useEffect(() => { setTimeout(() => setReady(true), 100); }, []);

  return (
    <section style={{ position: "relative", height: "72vh", minHeight: 520, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: "-5%",
        backgroundImage: `url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80)`,
        backgroundSize: "cover", backgroundPosition: "center 40%",
        transform: ready ? "scale(1.03)" : "scale(1.1)",
        transition: "transform 7s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.82) 0%, rgba(174,36,38,0.38) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, zIndex: 2 }} />

      {/* Breadcrumb */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <a href="/" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => e.target.style.color = "#fff"}
            onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.55)"}
          >Home</a>
          <ChevronRight size={14} />
          <span style={{ color: R }}>Location Advantage</span>
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Neemrana, Rajasthan
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,5.5vw,66px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Prime Location Near{" "}
              <span style={{ color: R, whiteSpace: "nowrap" }}>NH-48</span>,<br />Neemrana
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 600, margin: "0 auto" }}>
              Strategically located in Neemrana with excellent connectivity to major industrial, commercial, and urban hubs across Rajasthan and NCR.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. QUICK DISTANCE STRIP ──────────────────────────────────────────────────
function DistanceStrip() {
  const distances = [
    { label: "NH-48",    val: "250 m" },
    { label: "RIICO",    val: "2 km" },
    { label: "Behror",   val: "15 km" },
    { label: "Gurugram", val: "85 km" },
    { label: "Jaipur",   val: "150 km" },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(5,1fr)" }} className="dist-strip">
        {distances.map((d, i) => (
          <div key={d.label} style={{ padding: "26px 20px", textAlign: "center", borderRight: i < distances.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.18)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(22px,2.5vw,34px)", fontWeight: 700, lineHeight: 1 }}>{d.val}</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, marginTop: 8, letterSpacing: "0.1em", textTransform: "uppercase" }}>{d.label}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:640px){.dist-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. MAP + INTRO SPLIT ─────────────────────────────────────────────────────
function MapIntroSection() {
  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="map-grid">

          {/* Text */}
          <Reveal direction="left">
            <div>
              <SectionLabel>Location Advantage</SectionLabel>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 700, margin: "0 0 24px", lineHeight: 1.2 }}>
                The Most Connected<br /><span style={{ color: R }}>Address in Neemrana</span>
              </h2>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
                Wonder Kutumb is strategically located in Neemrana — one of Rajasthan's fastest-growing industrial corridors. Sitting just 250 metres from the NH-48 Delhi–Jaipur Highway, residents enjoy seamless connectivity to both the national capital region and Jaipur.
              </p>
              <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 36 }}>
                With the RIICO Industrial Area and the Japanese Industrial Zone within short driving distance, Wonder Kutumb is perfectly positioned for working professionals and families seeking modern residential comfort near their workplace.
              </p>

              {/* Address card */}
              <div style={{ background: BG2, borderRadius: 14, padding: "20px 22px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 28 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `rgba(174,36,38,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <MapPin size={20} color={R} strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Full Address</div>
                  <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, lineHeight: 1.6 }}>Near Raath International School,<br />NH-48 Jaipur Delhi Highway, Neemrana</div>
                </div>
              </div>

              <a href="https://maps.app.goo.gl/BtX5gos5hotXwAmH9" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "13px 30px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 24px rgba(174,36,38,0.35)`, transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
              ><Navigation size={15} /> Open in Google Maps</a>
            </div>
          </Reveal>

          {/* Embedded map */}
          <Reveal direction="right" delay={0.1}>
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.14)", border: `1px solid ${BORDER}` }}>
                <iframe
                  title="Wonder Kutumb Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14029!2d76.4081!3d27.9975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d53595857fd19%3A0x1ef2b4ce1c85d9dd!2sWonder+Kutumb!5e0!3m2!1sen!2sin!4v1700000000001"
                  width="100%"
                  height="420"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              {/* Floating pin badge */}
              <div style={{ position: "absolute", top: -16, right: -16, background: R, borderRadius: 16, padding: "16px 20px", textAlign: "center", boxShadow: `0 12px 36px rgba(174,36,38,0.45)`, zIndex: 2 }}>
                <MapPin size={28} color="#fff" strokeWidth={1.8} />
                <div style={{ color: "rgba(255,255,255,0.85)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, marginTop: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Neemrana</div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
      <style>{`@media(max-width:768px){.map-grid{grid-template-columns:1fr!important;gap:48px!important}}`}</style>
    </section>
  );
}



// ─── 5. NEARBY FACILITIES ─────────────────────────────────────────────────────
function NearbySection() {
  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Within Reach</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 18px" }}>
              Nearby <span style={{ color: R }}>Facilities</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              Schools, hospitals, and markets — everything your family needs is just minutes away.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
          {NEARBY.map((cat, idx) => (
            <Reveal key={cat.category} delay={0.05}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="nearby-row">
                {/* Image — alternating sides */}
                {idx % 2 === 0 && <NearbyImg cat={cat} />}
                <NearbyText cat={cat} />
                {idx % 2 !== 0 && <NearbyImg cat={cat} />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.nearby-row{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  );
}

function NearbyImg({ cat }) {
  return (
    <div style={{ borderRadius: 22, overflow: "hidden", aspectRatio: "16/10", position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.1)" }}>
      <img src={cat.img} alt={cat.category}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.8s cubic-bezier(.22,1,.36,1)" }}
        onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
        onMouseLeave={(e) => e.target.style.transform = "none"}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 55%)" }} />
      {/* Category badge */}
      <div style={{ position: "absolute", top: 18, left: 18, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderRadius: 30, padding: "7px 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: cat.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <cat.Icon size={14} color={cat.color} strokeWidth={2} />
        </div>
        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: INK, letterSpacing: "0.06em", textTransform: "uppercase" }}>{cat.category.split(" ")[0]}</span>
      </div>
    </div>
  );
}

function NearbyText({ cat }) {
  return (
    <div>
      {/* Category label */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: cat.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <cat.Icon size={22} color={cat.color} strokeWidth={1.7} />
        </div>
        <div>
          <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 2 }}>Nearby</div>
          <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(20px,2.5vw,30px)", fontWeight: 700, margin: 0 }}>{cat.category}</h3>
        </div>
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
        {cat.items.map((item) => (
          <div key={item.name} style={{
            background: item.highlight ? `rgba(174,36,38,0.04)` : BG2,
            border: item.highlight ? `1px solid rgba(174,36,38,0.25)` : `1px solid rgba(0,0,0,0.06)`,
            borderRadius: 14, padding: "18px 20px",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
            transition: "all 0.3s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `rgba(174,36,38,0.06)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.style.transform = "translateX(6px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = item.highlight ? `rgba(174,36,38,0.04)` : BG2; e.currentTarget.style.borderColor = item.highlight ? `rgba(174,36,38,0.25)` : `rgba(0,0,0,0.06)`; e.currentTarget.style.transform = "none"; }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.highlight ? R : INK3, flexShrink: 0 }} />
              <span style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: item.highlight ? 600 : 400 }}>{item.name}</span>
              {item.highlight && (
                <span style={{ background: R, color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "2px 8px", borderRadius: 20 }}>Closest</span>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <Clock size={13} color={INK3} strokeWidth={1.8} />
              <span style={{ color: item.highlight ? R : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: item.highlight ? 700 : 400 }}>{item.dist}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 6. WHY NEEMRANA STATS ────────────────────────────────────────────────────
function NeemranaSection() {
  const [ref, inView] = useInView(0.2);
  const c1 = useCounter(200, inView);
  const c2 = useCounter(40,  inView);
  const c3 = useCounter(85,  inView);
  const c4 = useCounter(150, inView);

  const reasons = [
    { Icon: TrendingUp,  title: "Fastest Growing Hub",    desc: "Neemrana is among Rajasthan's top industrial and real estate growth corridors, attracting global investment." },
    { Icon: Factory,     title: "Japanese Industrial Zone",desc: "Home to Japan's largest industrial zone outside Japan — driving employment and real estate demand." },
    { Icon: Route,       title: "NH-48 Connectivity",     desc: "Direct access to the Delhi–Mumbai Industrial Corridor and seamless highway connectivity to NCR." },
    { Icon: Building2,   title: "Affordable Prices",      desc: "Property prices in Neemrana are significantly lower than Gurugram and Bhiwadi — higher ROI potential." },
  ];

  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Investment Case</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Why <span style={{ color: R }}>Neemrana?</span>
            </h2>
          </div>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={0.05}>
          <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginBottom: 64 }} className="stats-row">
            {[
              { num: c1, suffix: "+",  label: "Companies in RIICO" },
              { num: c2, suffix: "+",  label: "Japanese Firms" },
              { num: c3, suffix: " km",label: "From Gurugram" },
              { num: c4, suffix: " km",label: "From Jaipur" },
            ].map((s) => (
              <div key={s.label} style={{ background: BG, borderRadius: 18, padding: "32px 20px", textAlign: "center", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.style.boxShadow = `0 16px 48px rgba(174,36,38,0.1)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; }}
              >
                <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,3.5vw,48px)", fontWeight: 700, lineHeight: 1 }}>{s.num}{s.suffix}</div>
                <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, marginTop: 10, letterSpacing: "0.05em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Reasons grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, alignItems: "stretch" }} className="nr-grid">
          {reasons.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="nr-card-reveal">
              <div style={{ background: BG, borderRadius: 18, padding: "36px 30px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.querySelector(".nr-bar").style.width = "100%"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector(".nr-bar").style.width = "0%"; }}
              >
                <div className="nr-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 54, height: 54, borderRadius: 15, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, flexShrink: 0 }}>
                  <Icon size={26} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 600, margin: "0 0 12px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0, flex: 1 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`.nr-card-reveal{height:100%}@media(max-width:640px){.stats-row{grid-template-columns:1fr 1fr!important}.nr-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}


// ─── 8. HERITAGE SECTION ─────────────────────────────────────────────────────
function HeritageSection() {
  const spots = [
    {
      title: "Neemrana Baori",
      subtitle: "The Ancient Stepwell · c. 1700 AD",
      desc: "One of Rajasthan's most breathtaking architectural marvels, the Neemrana Baori plunges nine underground floors — nearly 170 steps — into the earth. Built with 86 colonnaded openings at ground level, it served as both a water source and a travellers' rest along the historic caravan route. Each subterranean level stands roughly 20 feet high, creating a cathedral-like descent that has awed visitors for centuries.",
      highlights: ["9 Underground Floors", "170 Steps Deep", "86 Colonnaded Arches", "Built c. 1700 AD"],
    },
    {
      title: "Neemrana Fort Palace",
      subtitle: "15th-Century Heritage Hotel",
      desc: "Perched on a rocky hilltop overlooking the Aravalli ranges, the 15th-century Neemrana Fort Palace is one of India's oldest heritage hotels. Built by the Chauhan rulers — descendants of the legendary Prithviraj Chauhan — the fort has been meticulously restored into a luxury retreat. It also hosts India's first zipline tour, offering a breathtaking aerial view of the historic landscape.",
      highlights: ["15th Century", "Heritage Hotel", "India's 1st Zipline", "Chauhan Dynasty"],
    },
  ];

  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Cultural Heritage</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.2 }}>
              Neemrana's <span style={{ color: R }}>Timeless Wonders</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 560, margin: "0 auto", lineHeight: 1.85 }}>
              Living at Wonder Kutumb means being steps away from centuries of history — two of Rajasthan's most iconic landmarks are right in your neighbourhood.
            </p>
          </div>
        </Reveal>

        {/* Hero image */}
        <Reveal delay={0.05}>
          <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 72px rgba(0,0,0,0.16)", marginBottom: 60, position: "relative" }}>
            <img
              src="/neemrana_fort.jpeg"
              alt="Neemrana Fort Palace and Baori Rajasthan"
              style={{ width: "100%", height: "clamp(280px,45vw,520px)", objectFit: "cover", display: "block" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.05) 50%)" }} />
            <div style={{ position: "absolute", bottom: 28, left: 32 }}>
              <div style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>Just Minutes Away</div>
              <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(18px,2.5vw,32px)", fontWeight: 700 }}>Neemrana Fort Palace &amp; Baori</div>
            </div>
          </div>
        </Reveal>

        {/* Two cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} className="heritage-grid">
          {spots.map((spot, i) => (
            <Reveal key={spot.title} delay={i * 0.1}>
              <div style={{ background: BG2, borderRadius: 20, padding: "36px 32px", border: `1px solid ${BORDER}`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", height: "100%" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = BORDER; }}
              >
                <div style={{ display: "inline-block", background: `rgba(174,36,38,0.08)`, borderRadius: 8, padding: "4px 14px", marginBottom: 16 }}>
                  <span style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{spot.subtitle}</span>
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(20px,2vw,28px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.2 }}>{spot.title}</h3>
                <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.85, margin: "0 0 24px" }}>{spot.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {spot.highlights.map((h) => (
                    <span key={h} style={{ background: BG, border: `1px solid ${BORDER}`, borderRadius: 20, padding: "5px 14px", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 500 }}>{h}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:640px){.heritage-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 9. CTA ───────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ background: R, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "130%", height: "130%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Visit Wonder Kutumb Today
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Come experience the location firsthand — our team will show you how well-connected and future-ready Neemrana truly is.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: R, textDecoration: "none", padding: "15px 36px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            ><Phone size={16} /> Book a Site Visit</a>
            <a href="https://maps.app.goo.gl/BtX5gos5hotXwAmH9" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "#fff", textDecoration: "none", padding: "14px 36px", borderRadius: 50, border: "1.5px solid rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = "scale(1.04)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; }}
            ><ArrowRight size={16} /> Get Directions</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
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

function Footer() {
  return (
    <footer style={{ background: "#050505", color: "#fff", padding: "60px 2rem 28px" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ height: 2, background: `linear-gradient(90deg,transparent,${R},transparent)`, marginBottom: 56 }} />
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="lp-footer-grid">
          <div>
            <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain", marginBottom: 20 }} onError={(e) => e.target.style.display = "none"} />
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, maxWidth: 300 }}>Premium 1 & 2 BHK residences in Neemrana — redefining family living in Rajasthan's growth corridor.</p>
          </div>
          {[{ title: "Quick Links", links: FOOTER_LINKS.slice(0,5) }, { title: "More", links: FOOTER_LINKS.slice(5) }].map((col) => (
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
      <style>{`@media(max-width:768px){.lp-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "lpFloatPulse 3s ease-in-out infinite",
      }}
    >
      <span style={{ flexShrink: 0, display: "flex" }}><Home size={20} color="#fff" strokeWidth={2} /></span>
      <span style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(-8px)", transition: "all 0.3s ease 0.05s", overflow: "hidden" }}>Download Brochure</span>
    </a>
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
  @keyframes lpFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function LocationPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <DistanceStrip />
        <MapIntroSection />
        <NearbySection />
        <NeemranaSection />
        <HeritageSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}