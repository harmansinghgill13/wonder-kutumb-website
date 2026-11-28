import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MapPin, Home, Maximize2, Bath, Wind, ChevronRight,
  CheckCircle2, BedDouble, UtensilsCrossed, Sofa,
  ArrowRight, Phone, BadgeCheck, Ruler,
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

// ─── IMAGES ───────────────────────────────────────────────────────────────────
const BANNER_IMG  = "https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg";
const LAYOUT_1BHK = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-1bhk.png";
const LAYOUT_2BHK = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-2bhk.png";
const LAYOUT_MAIN = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout.png";
const PARK_VIEW   = "https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png";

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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="fp-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="fp-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="fp-hamburger">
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
      <style>{`@media(max-width:960px){.fp-desktop-nav{display:none!important}.fp-nav-cta{display:none!important}.fp-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(${BANNER_IMG})`,
        backgroundSize: "cover", backgroundPosition: "center",
        transform: ready ? "scale(1.03)" : "scale(1.1)",
        transition: "transform 7s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.80) 0%, rgba(174,36,38,0.35) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, zIndex: 2 }} />

      {/* Breadcrumb */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <a href="/" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => e.target.style.color = "#fff"}
            onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.55)"}
          >Home</a>
          <ChevronRight size={14} />
          <span style={{ color: R }}>Floor Plans</span>
        </div>
      </div>

      {/* Centered content */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 800 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Wonder Kutumb, Neemrana
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,6vw,70px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.4)" }}>
              Spacious 1 & 2 BHK{" "}
              <span style={{ color: R }}>Floor Plans</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 560, margin: "0 auto" }}>
              Thoughtfully designed apartments offering the perfect blend of space, light, and modern living for every kind of family.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. UNIT TYPE TABS ────────────────────────────────────────────────────────
function UnitTypeTabs() {
  const [active, setActive] = useState(0);
  const tabs = ["1 BHK Apartments", "2 BHK Apartments"];
  return (
    <section style={{ background: INK, padding: "0" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActive(i)} style={{
            flex: 1, padding: "22px 32px",
            background: active === i ? R : "transparent",
            border: "none", cursor: "pointer",
            color: active === i ? "#fff" : "rgba(255,255,255,0.45)",
            fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600,
            letterSpacing: "0.06em", textTransform: "uppercase",
            transition: "all 0.3s", borderRight: i === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}>
            <BedDouble size={18} strokeWidth={1.8} />
            {t}
          </button>
        ))}
      </div>
      {/* Tab content panels */}
      {active === 0 && <BHK1Panel />}
      {active === 1 && <BHK2Panel />}
    </section>
  );
}

// ─── 3. 1 BHK PANEL ──────────────────────────────────────────────────────────
function BHK1Panel() {
  const features = [
    { Icon: Sofa,           label: "Spacious Living Room",  desc: "Generous open living area with natural light and cross ventilation." },
    { Icon: UtensilsCrossed,label: "Kitchen",        desc: "Well-appointed kitchen with premium fittings and ample storage." },
    { Icon: BedDouble,      label: "Bedroom",               desc: "Comfortable master bedroom with built-in wardrobe provision." },
    { Icon: Wind,           label: "Balcony",               desc: "Private balcony with scenic garden or road-facing views." },
  ];

  return (
    <div style={{ background: BG }}>
      {/* Split layout — floor plan image + specs */}
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "100px 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="bhk-grid">

          {/* Image */}
          <Reveal direction="left">
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.12)", border: `1px solid ${BORDER}`, background: "#fff" }}>
                <img src={LAYOUT_1BHK} alt="1 BHK Floor Plan"
                  style={{ width: "100%", display: "block", objectFit: "contain", maxHeight: 480, background: "#fff" }}
                />
              </div>
              {/* Floating salable area badge */}
              <div style={{ position: "absolute", top: -16, right: -16, background: R, borderRadius: 16, padding: "18px 22px", textAlign: "center", boxShadow: `0 12px 36px rgba(174,36,38,0.45)`, zIndex: 2 }}>
                <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 26, fontWeight: 700, lineHeight: 1 }}>350</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>sq. ft.</div>
              </div>
            </div>
          </Reveal>

          {/* Text + features */}
          <Reveal direction="right" delay={0.1}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <div style={{ width: 24, height: 2, background: R }} />
                <span style={{ color: R, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>1 BHK Configuration</span>
              </div>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.2 }}>
                1 BHK Flats in<br /><span style={{ color: R }}>Neemrana</span>
              </h2>
              <p style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontStyle: "italic", fontSize: 15, margin: "0 0 12px" }}>
                Ideal for small and medium families.
              </p>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 32 }}>
                Perfectly sized for young families and working professionals, our 1 BHK apartments offer efficient layouts with premium finishes. Every square foot is thoughtfully utilised for maximum comfort.
              </p>

              {/* Carpet area highlight */}
              <div style={{ background: BG2, borderRadius: 14, padding: "16px 20px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `rgba(174,36,38,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Ruler size={20} color={R} strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>Salable Area</div>
                  <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 700 }}>350 sq. ft.</div>
                </div>
              </div>

              {/* Feature list */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {features.map(({ Icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} color={R} strokeWidth={1.8} />
                    </div>
                    <span style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </div>

              <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "13px 32px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 24px rgba(174,36,38,0.35)`, transition: "all 0.3s", marginTop: 32 }}
                onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
              ><Phone size={15} /> Enquire About 1 BHK</a>
            </div>
          </Reveal>

        </div>
      </div>

      {/* Feature detail cards */}
      <div style={{ background: BG2, padding: "80px 2rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <SectionLabel>What's Inside</SectionLabel>
              <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(24px,3vw,40px)", fontWeight: 700, margin: 0 }}>
                1 BHK <span style={{ color: R }}>Features</span>
              </h3>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            {features.map(({ Icon, label, desc }, i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div style={{ background: BG, borderRadius: 18, padding: "32px 28px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.querySelector(".fbar").style.width = "100%"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector(".fbar").style.width = "0%"; }}
                >
                  <div className="fbar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <Icon size={24} color={R} strokeWidth={1.6} />
                  </div>
                  <h4 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, margin: "0 0 10px" }}>{label}</h4>
                  <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. 2 BHK PANEL ──────────────────────────────────────────────────────────
function BHK2Panel() {
  const features = [
    { Icon: Sofa,           label: "Large Living",  desc: "Open-plan living and dining area crafted for family gatherings and entertaining." },
    { Icon: BedDouble,      label: "2 Bedrooms",             desc: "Master bedroom and second bedroom both with ample natural light and space." },
    { Icon: UtensilsCrossed,label: "Premium Finishes",       desc: "Vitrified flooring, premium sanitary fittings, and high-quality wall finishes throughout." },
    { Icon: Wind,           label: "Balcony",           desc: "Balcony ideal for morning tea, gardening, or simply unwinding." },
  ];

  return (
    <div style={{ background: BG }}>
      {/* Split layout — specs + floor plan image */}
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "100px 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="bhk-grid">

          {/* Text left side */}
          <Reveal direction="left">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                <div style={{ width: 24, height: 2, background: R }} />
                <span style={{ color: R, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>2 BHK Configuration</span>
              </div>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.2 }}>
                2 BHK Apartments in<br /><span style={{ color: R }}>Neemrana</span>
              </h2>
              <p style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontStyle: "italic", fontSize: 15, margin: "0 0 12px" }}>
                Perfect for growing families seeking extra space.
              </p>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 32 }}>
                Our 2 BHK apartments are designed for families who value space, privacy, and premium living. With balconies and large living areas, every moment at home feels expansive and comfortable.
              </p>

              {/* Carpet area highlight */}
              <div style={{ background: BG2, borderRadius: 14, padding: "16px 20px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `rgba(174,36,38,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Ruler size={20} color={R} strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>Salable Area</div>
                  <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 700 }}>550 sq. ft.</div>
                </div>
              </div>

              {/* Feature list */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {features.map(({ Icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} color={R} strokeWidth={1.8} />
                    </div>
                    <span style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </div>

              <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "13px 32px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 24px rgba(174,36,38,0.35)`, transition: "all 0.3s", marginTop: 32 }}
                onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
              ><Phone size={15} /> Enquire About 2 BHK</a>
            </div>
          </Reveal>

          {/* Image right side */}
          <Reveal direction="right" delay={0.1}>
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.12)", border: `1px solid ${BORDER}`, background: "#fff" }}>
                <img src={LAYOUT_2BHK} alt="2 BHK Floor Plan"
                  style={{ width: "100%", display: "block", objectFit: "contain", maxHeight: 480, background: "#fff" }}
                />
              </div>
              {/* Floating salable area badge */}
              <div style={{ position: "absolute", top: -16, left: -16, background: R, borderRadius: 16, padding: "18px 22px", textAlign: "center", boxShadow: `0 12px 36px rgba(174,36,38,0.45)`, zIndex: 2 }}>
                <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 26, fontWeight: 700, lineHeight: 1 }}>550</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>sq. ft.</div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>

      {/* Feature detail cards */}
      <div style={{ background: BG2, padding: "80px 2rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <SectionLabel>What's Inside</SectionLabel>
              <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(24px,3vw,40px)", fontWeight: 700, margin: 0 }}>
                2 BHK <span style={{ color: R }}>Features</span>
              </h3>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, alignItems: "stretch" }} className="f2-grid">
            {features.map(({ Icon, label, desc }, i) => (
              <Reveal key={label} delay={i * 0.07} className="f2-card-reveal">
                <div style={{ background: BG, borderRadius: 18, padding: "32px 28px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.querySelector(".fbar2").style.width = "100%"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector(".fbar2").style.width = "0%"; }}
                >
                  <div className="fbar2" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, flexShrink: 0 }}>
                    <Icon size={24} color={R} strokeWidth={1.6} />
                  </div>
                  <h4 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, margin: "0 0 10px" }}>{label}</h4>
                  <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.75, margin: 0, flex: 1 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <style>{`.f2-card-reveal{height:100%}@media(max-width:900px){.f2-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:560px){.f2-grid{grid-template-columns:1fr!important}}`}</style>
        </div>
      </div>
    </div>
  );
}

// ─── 5. MASTER LAYOUT ────────────────────────────────────────────────────────
function MasterLayout() {
  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Site Plan</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Master <span style={{ color: R }}>Layout</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 520, margin: "0 auto" }}>
              Wide internal roads, green zones, and centrally located amenities make Wonder Kutumb a thoughtfully planned community.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ borderRadius: 22, overflow: "hidden", border: `1px solid ${BORDER}`, boxShadow: "0 24px 64px rgba(0,0,0,0.08)", background: "#fff" }}>
            <img src={LAYOUT_MAIN} alt="Master Layout"
              style={{ width: "100%", display: "block", objectFit: "contain", maxHeight: 640, background: "#fff" }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 6. COMPARISON TABLE ─────────────────────────────────────────────────────
function ComparisonTable() {
  const rows = [
    { label: "Salable Area",        bhk1: "350 sq. ft.",           bhk2: "550 sq. ft." },
    { label: "Bedrooms",           bhk1: "1",                     bhk2: "2" },
    { label: "Living Room",        bhk1: "Spacious",              bhk2: "Dining" },
    { label: "Kitchen",            bhk1: "1",                     bhk2: "1" },
    { label: "Balcony",            bhk1: "Yes",                   bhk2: "Balcony" },
    { label: "Ideal For",          bhk1: "Small / Medium Family", bhk2: "Growing Families" },
    { label: "Finishes",           bhk1: "Premium",               bhk2: "Premium+" },
  ];

  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Compare Units</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              1 BHK vs <span style={{ color: R }}>2 BHK</span>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ borderRadius: 20, overflow: "hidden", border: `1px solid ${BORDER}`, boxShadow: "0 8px 40px rgba(0,0,0,0.07)" }}>
            {/* Header */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: INK }}>
              <div style={{ padding: "20px 28px", color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }}>Feature</div>
              <div style={{ padding: "20px 28px", textAlign: "center", borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 600 }}>1 BHK</span>
              </div>
              <div style={{ padding: "20px 28px", textAlign: "center", background: R, borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 600 }}>2 BHK</span>
              </div>
            </div>
            {/* Rows */}
            {rows.map((r, i) => (
              <div key={r.label} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: i % 2 === 0 ? BG : BG2, borderBottom: i < rows.length - 1 ? `1px solid rgba(174,36,38,0.06)` : "none" }}>
                <div style={{ padding: "18px 28px", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 10 }}>
                  <CheckCircle2 size={15} color={R} strokeWidth={2} />
                  {r.label}
                </div>
                <div style={{ padding: "18px 28px", textAlign: "center", color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, borderLeft: `1px solid rgba(174,36,38,0.06)` }}>{r.bhk1}</div>
                <div style={{ padding: "18px 28px", textAlign: "center", color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, borderLeft: `1px solid rgba(174,36,38,0.06)`, background: `rgba(174,36,38,0.03)` }}>{r.bhk2}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 7. VISUAL GALLERY ────────────────────────────────────────────────────────
function VisualGallery() {
  const images = [
    { src: PARK_VIEW, label: "Park & Exterior View" },
    { src: "https://wondermegacity.com/wonderkutumb_gallery/wonderkutumb_interior2", label: "Living Room" },
    { src: "https://wondermegacity.com/wonderkutumb_gallery/wonderkutumb_interior", label: "Kitchen" },
    { src: "/2bhk_room.jpeg", label: "2 BHK Living Room" },
  ];

  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Interiors & Views</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Inside <span style={{ color: R }}>Wonder Kutumb</span>
            </h2>
          </div>
        </Reveal>

        {/* Row 1: Park & Exterior full width */}
        <Reveal delay={0}>
          <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", height: 320, boxShadow: "0 8px 32px rgba(0,0,0,0.1)", marginBottom: 20 }}
            onMouseEnter={(e) => { e.currentTarget.querySelector(".gi").style.transform = "scale(1.06)"; e.currentTarget.querySelector(".go").style.opacity = "1"; }}
            onMouseLeave={(e) => { e.currentTarget.querySelector(".gi").style.transform = "scale(1)"; e.currentTarget.querySelector(".go").style.opacity = "0.6"; }}
          >
            <img className="gi" src={images[0].src} alt={images[0].label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
            <div className="go" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 55%)", opacity: 0.6, transition: "opacity 0.4s" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 20px" }}>
              <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 17, fontWeight: 600 }}>{images[0].label}</span>
            </div>
          </div>
        </Reveal>

        {/* Row 2: Living Room, Kitchen, Balcony View */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="gallery-grid">
          {images.slice(1).map((img, i) => (
            <Reveal key={img.label} delay={(i + 1) * 0.07}>
              <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", height: 240, boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
                onMouseEnter={(e) => { e.currentTarget.querySelector(".gi2").style.transform = "scale(1.07)"; e.currentTarget.querySelector(".go2").style.opacity = "1"; }}
                onMouseLeave={(e) => { e.currentTarget.querySelector(".gi2").style.transform = "scale(1)"; e.currentTarget.querySelector(".go2").style.opacity = "0.6"; }}
              >
                <img className="gi2" src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
                <div className="go2" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 55%)", opacity: 0.6, transition: "opacity 0.4s" }} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "14px 18px" }}>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 15, fontWeight: 600 }}>{img.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:768px){ .gallery-grid{ grid-template-columns:1fr!important; } }
      `}</style>
    </section>
  );
}

// ─── 8. CTA ───────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ background: R, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "130%", height: "130%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Find Your Perfect Home
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Whether it's a cosy 1 BHK or a spacious 2 BHK, our team is ready to help you find the right apartment at Wonder Kutumb.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: R, textDecoration: "none", padding: "15px 36px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            ><Phone size={16} /> Book a Site Visit</a>
            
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="fp-footer-grid">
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
      <style>{`@media(max-width:768px){.fp-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "fpFloatPulse 3s ease-in-out infinite",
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
  @keyframes fpFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  @media(max-width:768px){.bhk-grid{grid-template-columns:1fr!important;gap:48px!important}}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function FloorPlansPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <UnitTypeTabs />
        <MasterLayout />
        <ComparisonTable />
        <VisualGallery />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}