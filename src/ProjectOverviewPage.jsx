import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MapPin, Home, Calendar, ShieldCheck, BadgeCheck,
  ChevronRight, Building2, Ruler, TreePine, Bike,
  Landmark, Route, CheckCircle2, Phone,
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

// ─── PROJECT IMAGES ───────────────────────────────────────────────────────────
const PARK_VIEW   = "https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png";
const LAYOUT_MAIN = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout.png";
const LAYOUT_2BHK = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-2bhk.png";
const LAYOUT_1BHK = "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-1bhk.png";
const HERO_IMG    = "https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg";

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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="ov-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="ov-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="ov-hamburger">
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
      <style>{`@media(max-width:960px){.ov-desktop-nav{display:none!important}.ov-nav-cta{display:none!important}.ov-hamburger{display:block!important}}`}</style>
    </nav>
  );
}

// ─── 1. BANNER (About-page style) ────────────────────────────────────────────
function Banner() {
  const [ready, setReady] = useState(false);
  useEffect(() => { setTimeout(() => setReady(true), 100); }, []);

  return (
    <section style={{ position: "relative", height: "72vh", minHeight: 520, overflow: "hidden" }}>
      {/* Background with Ken Burns slow zoom */}
      <div style={{
        position: "absolute", inset: "-5%",
        backgroundImage: `url(${HERO_IMG})`,
        backgroundSize: "cover", backgroundPosition: "center",
        transform: ready ? "scale(1.03)" : "scale(1.1)",
        transition: "transform 7s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }} />

      {/* Gradient overlay — matches About page exactly */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.80) 0%, rgba(174,36,38,0.35) 100%)" }} />

      {/* Bottom red accent bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, zIndex: 2 }} />

      {/* Breadcrumb — top center */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <a href="/" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => e.target.style.color = "#fff"}
            onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.55)"}
          >Home</a>
          <ChevronRight size={14} />
          <span style={{ color: R }}>Project Overview</span>
        </div>
      </div>

      {/* Centered content — title + tagline only, matching About page */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 800 }}>

          {/* Eyebrow */}
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Neemrana, Rajasthan
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>

          {/* H1 */}
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{
              color: "#fff",
              fontFamily: "'Playfair Display',Georgia,serif",
              fontSize: "clamp(34px,6vw,72px)",
              fontWeight: 700,
              lineHeight: 1.1,
              margin: "0 0 22px",
              textShadow: "0 2px 32px rgba(0,0,0,0.4)",
            }}>
              Project{" "}
              <span style={{ color: R }}>
                Overview
              </span>
            </h1>
          </div>

          {/* Tagline */}
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{
              color: "rgba(255,255,255,0.72)",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "clamp(14px,1.8vw,17px)",
              lineHeight: 1.85,
              maxWidth: 580,
              margin: "0 auto",
            }}>
              A premium gated community — spacious 2 & 3 BHK homes built for comfort, security, and lasting value in Neemrana.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

// ─── 2. QUICK STATS STRIP ─────────────────────────────────────────────────────
function QuickStats() {
  const stats = [
    { Icon: MapPin,    label: "Location",   val: "Neemrana" },
    { Icon: Home,      label: "Type",        val: "1 BHK & 2 BHK" },
    { Icon: Building2, label: "Project",     val: "Residential Gated" },
    { Icon: BadgeCheck,label: "RERA",        val: "Approved" },
  ];

  return (
    <section style={{ background: INK, padding: "0" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }} className="stats-strip">
          {stats.map((s, i) => (
            <div key={s.label} style={{
              padding: "28px 24px", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
              transition: "background 0.3s", cursor: "default",
              display: "flex", alignItems: "center", gap: 14,
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.15)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `rgba(174,36,38,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <s.Icon size={18} color={R} strokeWidth={1.8} />
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{s.label}</div>
                <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600 }}>{s.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.stats-strip{grid-template-columns:1fr 1fr!important}}`}</style>
      <style>{`@media(max-width:480px){.stats-strip{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. INTRO + PARK IMAGE ────────────────────────────────────────────────────
function IntroSection() {
  return (
    <section id="details" style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="intro-grid">

          {/* Text side */}
          <Reveal direction="left">
            <div>
              <SectionLabel>About the Project</SectionLabel>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 700, margin: "0 0 28px", lineHeight: 1.2 }}>
                A Community Built for<br /><span style={{ color: R }}>Family Living</span>
              </h2>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
                Wonder Kutumb is a premium gated residential community offering spacious homes designed for comfortable family living. Nestled near Raath International School in Neemrana, it blends modern architecture with green open spaces.
              </p>
              <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 36 }}>
                The project is thoughtfully planned with wide internal roads, landscaped gardens, dedicated parking, and centralized amenities — delivering a peaceful and organized lifestyle for every resident.
              </p>

              {/* Address card */}
              <div style={{ background: BG2, borderRadius: 14, padding: "22px 24px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `rgba(174,36,38,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <MapPin size={20} color={R} strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Address</div>
                  <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, lineHeight: 1.6 }}>
                    Near Raath International School,<br />NH-48 Jaipur Delhi Highway, Neemrana
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Image side */}
          <Reveal direction="right" delay={0.1}>
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 22, overflow: "hidden", aspectRatio: "4/3", boxShadow: "0 32px 80px rgba(0,0,0,0.12)" }}>
                <img src={PARK_VIEW} alt="Wonder Kutumb Park View"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.8s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)" }} />
              </div>
              {/* Floating badge */}
              <div style={{ position: "absolute", bottom: -18, left: 28, background: R, borderRadius: 14, padding: "16px 22px", boxShadow: `0 12px 36px rgba(174,36,38,0.45)`, zIndex: 2 }}>
                <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700, lineHeight: 1 }}>RERA</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>Approved</div>
              </div>
              {/* Tag */}
              <div style={{ position: "absolute", top: 18, left: 18, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderRadius: 30, padding: "6px 16px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, color: R, letterSpacing: "0.08em", textTransform: "uppercase" }}>Park View</div>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.intro-grid{grid-template-columns:1fr!important;gap:48px!important}}`}</style>
    </section>
  );
}

// ─── 4. PROJECT DETAILS TABLE ────────────────────────────────────────────────
function ProjectDetails() {
  const details = [
    { Icon: MapPin,    label: "Location",       val: "Near Raath International School, Neemrana" },
    { Icon: MapPin,    label: "Address",         val: "Near Raath International School, NH-48, Neemrana" },
    { Icon: Home,      label: "Configuration",   val: "1 BHK & 2 BHK Apartments" },
    { Icon: Building2, label: "Project Type",    val: "Residential Gated Community" },
    { Icon: BadgeCheck,label: "RERA Status",     val: "Approved" },
  ];

  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Specifications</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Details</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="details-grid">
          {details.map(({ Icon, label, val }, i) => (
            <Reveal key={label + i} delay={i * 0.06}>
              <div style={{ background: BG, borderRadius: 16, padding: "28px 28px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", display: "flex", alignItems: "flex-start", gap: 18, transition: "all 0.35s cubic-bezier(.22,1,.36,1)" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 48px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 13, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={22} color={R} strokeWidth={1.7} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
                  <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{val}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:640px){.details-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 5. MASTER PLANNING ───────────────────────────────────────────────────────
function MasterPlanning() {
  const features = [
    { Icon: Route,     title: "Wide Internal Roads",    desc: "Smooth 24-ft internal roads ensure easy movement and parking throughout the community." },
    { Icon: TreePine,  title: "Landscaped Gardens",     desc: "Beautifully designed green belts and open parks create a serene living environment." },
    { Icon: Bike,      title: "Dedicated Parking",      desc: "2-wheeler parking for residents and visitors, with clearly marked bays." },
    { Icon: Landmark,  title: "Centralized Amenities",  desc: "Clubhouse, pool, gym, and play areas positioned at the heart of the community." },
    { Icon: ShieldCheck,title: "Gated Security",        desc: "Single controlled entry point with CCTV, intercom, and 24×7 security personnel." },
    { Icon: Ruler,     title: "Spacious Layouts",       desc: "Generous carpet areas, wide balconies, and cross-ventilated floor plans throughout." },
  ];

  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Design Philosophy</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 18px" }}>
              Master <span style={{ color: R }}>Planning</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 560, margin: "0 auto", lineHeight: 1.8 }}>
              Every corner of Wonder Kutumb is planned with intent — for safety, greenery, community, and ease of living.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {features.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <div style={{ background: BG, borderRadius: 18, padding: "36px 30px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden", cursor: "default" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.12)`;
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`;
                  e.currentTarget.querySelector(".mp-bar").style.width = "100%";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)";
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`;
                  e.currentTarget.querySelector(".mp-bar").style.width = "0%";
                }}
              >
                <div className="mp-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 54, height: 54, borderRadius: 15, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
                  <Icon size={26} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 600, margin: "0 0 12px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 6. LAYOUT VIEWER ────────────────────────────────────────────────────────
function LayoutViewer() {
  const [active, setActive] = useState(0);
  const layouts = [
    { img: LAYOUT_MAIN, label: "Master Layout",    desc: "Full project site plan showing towers, roads, amenities, and green zones." },
    { img: LAYOUT_1BHK, label: "1 BHK Floor Plan", desc: "Compact and efficient 1 BHK layout designed for comfortable everyday living." },
    { img: LAYOUT_2BHK, label: "2 BHK Floor Plan", desc: "Thoughtfully designed 2 BHK apartments with efficient space utilization and ventilation." },
  ];

  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Floor Plans</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Layouts</span>
            </h2>
          </div>
        </Reveal>

        {/* Tab buttons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48, flexWrap: "wrap" }}>
          {layouts.map((l, i) => (
            <button key={l.label} onClick={() => setActive(i)} style={{ background: active === i ? R : BG, border: active === i ? "none" : `1px solid ${BORDER}`, color: active === i ? "#fff" : INK2, padding: "11px 30px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.3s", letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: active === i ? `0 6px 20px rgba(174,36,38,0.35)` : "0 2px 8px rgba(0,0,0,0.06)" }}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Image + description */}
        <Reveal key={active}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
            <div style={{ borderRadius: 22, overflow: "hidden", border: `1px solid ${BORDER}`, boxShadow: "0 24px 64px rgba(0,0,0,0.08)", background: "#fff" }}>
              <img src={layouts[active].img} alt={layouts[active].label}
                style={{ width: "100%", display: "block", objectFit: "contain", maxHeight: 620, background: "#fff" }}
              />
            </div>
            <div style={{ background: BG2, borderRadius: 16, padding: "24px 28px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `rgba(174,36,38,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ruler size={18} color={R} strokeWidth={1.8} />
              </div>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, margin: 0, lineHeight: 1.7 }}>
                <strong style={{ color: INK }}>{layouts[active].label}:</strong> {layouts[active].desc}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 7. GALLERY STRIP ─────────────────────────────────────────────────────────
function GalleryStrip() {
  const images = [
    { src: "https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg",  label: "Community View" },
    { src: "https://kevnitserver.com/projects/wonder-kutumb/heroslider3.jpg.jpeg",  label: "Entrance & Roads" },
    { src: "https://wondermegacity.com/wonderkutumb_gallery/wonderkutumb_interior2", label: "Interiors" },
    { src: "/outdoor%20gym.png",                                                    label: "Outdoor Gym" },
  ];

  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Visual Tour</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Gallery</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
          {images.map((img, i) => (
            <Reveal key={img.label} delay={i * 0.06}>
              <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", aspectRatio: "16/10", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", cursor: "default" }}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector(".g-img").style.transform = "scale(1.07)";
                  e.currentTarget.querySelector(".g-overlay").style.opacity = "1";
                  e.currentTarget.querySelector(".g-label").style.transform = "translateY(0)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector(".g-img").style.transform = "scale(1)";
                  e.currentTarget.querySelector(".g-overlay").style.opacity = "0.65";
                  e.currentTarget.querySelector(".g-label").style.transform = "translateY(6px)";
                }}
              >
                <img className="g-img" src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
                <div className="g-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.7) 0%,rgba(0,0,0,0.05) 55%,transparent 100%)", opacity: 0.65, transition: "opacity 0.4s" }} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                <div className="g-label" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px", transform: "translateY(6px)", transition: "transform 0.4s cubic-bezier(.22,1,.36,1)" }}>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 17, fontWeight: 600, textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>{img.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 8. POSSESSION TIMELINE ───────────────────────────────────────────────────
function Timeline() {
  const steps = [
    { year: "2022", title: "Project Launch",       desc: "Land acquisition, RERA approval, and official project announcement." },
    { year: "2023", title: "Foundation Work",       desc: "Site clearance, soil testing, and foundation laying completed." },
    { year: "2024", title: "Structure Complete",    desc: "All towers' structural work and external finishes progressing." },
    { year: "2025", title: "Possession",            desc: "Expected handover to homeowners with all amenities operational.", active: true },
  ];

  return (
    <section style={{ background: INK, padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "120%", height: "120%", background: `radial-gradient(ellipse,rgba(174,36,38,0.15) 0%,transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel light>Construction Journey</SectionLabel>
            <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Project <span style={{ color: R }}>Timeline</span>
            </h2>
          </div>
        </Reveal>

        {/* Horizontal timeline */}
        <div style={{ position: "relative" }}>
          {/* Connector line */}
          <div style={{ position: "absolute", top: 28, left: "12.5%", right: "12.5%", height: 2, background: "rgba(255,255,255,0.1)", zIndex: 0 }} />
          <div style={{ position: "absolute", top: 28, left: "12.5%", width: "75%", height: 2, background: `linear-gradient(90deg, ${R}, rgba(174,36,38,0.4))`, zIndex: 1 }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative", zIndex: 2 }} className="timeline-grid">
            {steps.map((s, i) => (
              <Reveal key={s.year} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  {/* Dot */}
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: s.active ? R : "rgba(255,255,255,0.08)", border: s.active ? `none` : "2px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: s.active ? `0 0 0 6px rgba(174,36,38,0.2)` : "none", transition: "all 0.3s" }}>
                    {s.active
                      ? <CheckCircle2 size={26} color="#fff" strokeWidth={2} />
                      : <span style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700 }}>{i + 1}</span>
                    }
                  </div>
                  <div style={{ color: s.active ? R : "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 8 }}>{s.year}</div>
                  <h4 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 17, fontWeight: 600, margin: "0 0 10px" }}>{s.title}</h4>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){.timeline-grid{grid-template-columns:1fr 1fr!important}}`}</style>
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
            Interested in Wonder Kutumb?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Schedule a site visit, talk to our sales team, or download the brochure to learn everything about your future home.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="ov-footer-grid">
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
      <style>{`@media(max-width:768px){.ov-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "ovFloatPulse 3s ease-in-out infinite",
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
  @keyframes ovFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function ProjectOverviewPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <QuickStats />
        <IntroSection />
        <ProjectDetails />
        <MasterPlanning />
        <LayoutViewer />
        <GalleryStrip />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}