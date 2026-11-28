import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Target, Eye, Clock, Award, ShieldCheck, BadgeCheck,
  Users, Hammer, FileCheck, HeartHandshake, TrendingUp,
  MapPin, ChevronRight,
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

function SectionLabel({ children, light = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center", marginBottom: 18 }}>
      <div style={{ height: 1, width: 32, background: light ? "rgba(255,255,255,0.5)" : R }} />
      <span style={{ color: light ? "rgba(255,255,255,0.7)" : R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 600 }}>{children}</span>
      <div style={{ height: 1, width: 32, background: light ? "rgba(255,255,255,0.5)" : R }} />
    </div>
  );
}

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
        <a href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain" }} onError={(e) => { e.target.style.display = "none"; }} />
        </a>
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="about-desktop-nav">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <Link to={l.to} style={{
                color: solid ? INK2 : "rgba(255,255,255,0.9)",
                textDecoration: "none", fontSize: 11.5, fontWeight: 500,
                letterSpacing: "0.05em", padding: "6px 9px", borderRadius: 6,
                textTransform: "uppercase", transition: "color 0.25s, background 0.25s",
                display: "block", fontFamily: "'DM Sans',sans-serif",
              }}
                onMouseEnter={(e) => { e.target.style.color = R; e.target.style.background = "rgba(174,36,38,0.07)"; }}
                onMouseLeave={(e) => { e.target.style.color = solid ? INK2 : "rgba(255,255,255,0.9)"; e.target.style.background = "transparent"; }}
              >{l.label}</Link>
            </li>
          ))}
        </ul>
        <a href="/contact" className="about-nav-cta" style={{
          background: R, color: "#fff", textDecoration: "none", padding: "9px 22px",
          borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700,
          fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase",
          whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)`,
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="about-hamburger">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(255,255,255,0.99)", backdropFilter: "blur(20px)", padding: "1rem 2rem 2rem", borderTop: `1px solid ${BORDER}`, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}>
          {NAV_LINKS.map((l) => (
            <Link key={l.label} to={l.to} onClick={() => setMenuOpen(false)} style={{ display: "block", color: INK2, textDecoration: "none", padding: "11px 0", fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase", borderBottom: "1px solid rgba(0,0,0,0.05)", fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.target.style.color = R}
              onMouseLeave={(e) => e.target.style.color = INK2}
            >{l.label}</Link>
          ))}
        </div>
      )}
      <style>{`@media(max-width:960px){.about-desktop-nav{display:none!important}.about-nav-cta{display:none!important}.about-hamburger{display:block!important}}`}</style>
    </nav>
  );
}

// ─── 1. HERO ──────────────────────────────────────────────────────────────────
function AboutHero() {
  const [ready, setReady] = useState(false);
  useEffect(() => { setTimeout(() => setReady(true), 100); }, []);

  return (
    <section style={{ position: "relative", height: "72vh", minHeight: 520, overflow: "hidden" }}>
      {/* Background image */}
      <div style={{
        position: "absolute", inset: "-5%",
        backgroundImage: "url(https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center",
        transform: ready ? "scale(1.03)" : "scale(1.1)",
        transition: "transform 7s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }} />

      {/* Overlays */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.80) 0%, rgba(174,36,38,0.35) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)` }} />

      {/* Breadcrumb */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <a href="/" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => e.target.style.color = "#fff"}
            onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.55)"}
          >Home</a>
          <ChevronRight size={14} />
          <span style={{ color: R }}>About Us</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 800 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Our Story
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{
              color: "#fff", fontFamily: "'Playfair Display',Georgia,serif",
              fontSize: "clamp(34px,6vw,72px)", fontWeight: 700, lineHeight: 1.1,
              margin: "0 0 24px", textShadow: "0 2px 32px rgba(0,0,0,0.4)",
            }}>
              About <span style={{ color: R }}>Wonder Group</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(36px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 640, margin: "0 auto" }}>
              Building homes, nurturing trust — one family at a time across Rajasthan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. WHO WE ARE ────────────────────────────────────────────────────────────
function WhoWeAre() {
  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="about-two-col">

          {/* Images collage */}
          <Reveal direction="left">
            <div style={{ position: "relative", height: 520 }}>
              {/* Main image */}
              <div style={{ position: "absolute", top: 0, left: 0, width: "70%", height: "75%", borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.14)" }}>
                <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80" alt="Construction site" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
              </div>
              {/* Secondary image */}
              <div style={{ position: "absolute", bottom: 0, right: 0, width: "55%", height: "55%", borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.16)", border: `4px solid ${BG}` }}>
                <img src="https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg" alt="Modern apartment" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
              </div>
              {/* Experience badge */}
              <div style={{ position: "absolute", top: "38%", right: "28%", background: R, borderRadius: 18, padding: "22px 26px", textAlign: "center", boxShadow: "0 16px 40px rgba(174,36,38,0.4)", zIndex: 3 }}>
                <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 42, fontWeight: 700, lineHeight: 1 }}>20+</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, marginTop: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Years of<br />Experience</div>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <Reveal direction="right" delay={0.1}>
            <div>
              <SectionLabel>Who We Are</SectionLabel>
              <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,3.5vw,48px)", fontWeight: 700, margin: "0 0 28px", lineHeight: 1.2 }}>
                A Trusted Name in<br /><span style={{ color: R }}>Rajasthan Real Estate</span>
              </h2>
              <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.9, marginBottom: 22 }}>
                Wonder Group is a trusted real estate developer committed to delivering high-quality residential projects across Rajasthan. With over a decade of experience in construction and development, we have earned the confidence of hundreds of families who now call our projects home.
              </p>
              <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.85, marginBottom: 36 }}>
                We focus on three pillars that define everything we do — <strong style={{ color: INK2 }}>quality</strong>, <strong style={{ color: INK2 }}>transparency</strong>, and <strong style={{ color: INK2 }}>customer satisfaction</strong>. From the first brick to the final handover, every step is guided by our commitment to excellence.
              </p>

              {/* Inline stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 36 }}>
                {[
                  { num: "2000+", label: "Happy Families" },
                  { num: "7+",   label: "Projects Delivered" },
                  { num: "RERA", label: "Certified" },
                ].map((s) => (
                  <div key={s.label} style={{ borderLeft: `3px solid ${R}`, paddingLeft: 16 }}>
                    <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 28, fontWeight: 700, lineHeight: 1 }}>{s.num}</div>
                    <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, marginTop: 6, letterSpacing: "0.04em" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "13px 32px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 24px rgba(174,36,38,0.35)`, transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
              >Get in Touch <ChevronRight size={16} /></a>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-two-col{grid-template-columns:1fr!important;gap:48px!important}}`}</style>
    </section>
  );
}

// ─── 3. VISION & MISSION ──────────────────────────────────────────────────────
function VisionMission() {
  return (
    <section style={{ background: BG2, padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: "-15%", right: "-8%", width: 480, height: 480, borderRadius: "50%", background: `radial-gradient(circle,rgba(174,36,38,0.07) 0%,transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-15%", left: "-8%", width: 380, height: 380, borderRadius: "50%", background: `radial-gradient(circle,rgba(174,36,38,0.05) 0%,transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Purpose & Direction</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Our Vision & <span style={{ color: R }}>Mission</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "stretch" }} className="vm-grid">
          {/* Vision Card */}
          <Reveal direction="left" delay={0.05} className="vm-card-reveal">
            <div style={{ background: BG, borderRadius: 24, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", border: `1px solid ${BORDER}`, height: "100%", display: "flex", flexDirection: "column" }}>
              {/* Image top */}
              <div style={{ height: 220, overflow: "hidden", position: "relative", flexShrink: 0 }}>
                <img src="https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg" alt="Vision" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(174,36,38,0.5) 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: 20, left: 24, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: R, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Eye size={22} color="#fff" strokeWidth={1.8} />
                  </div>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700 }}>Our Vision</span>
                </div>
              </div>
              {/* Content */}
              <div style={{ padding: "32px 32px 36px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
                  To develop modern residential communities that provide <strong style={{ color: INK }}>comfort</strong>, <strong style={{ color: INK }}>security</strong>, and <strong style={{ color: INK }}>long-term value</strong> for every family that chooses to live in a Wonder Group home.
                </p>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0 }}>
                  We envision a Rajasthan where every family has access to premium housing — designed thoughtfully, built durably, and priced fairly.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Mission Card */}
          <Reveal direction="right" delay={0.1} className="vm-card-reveal">
            <div style={{ background: BG, borderRadius: 24, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", border: `1px solid ${BORDER}`, height: "100%", display: "flex", flexDirection: "column" }}>
              {/* Image top */}
              <div style={{ height: 220, overflow: "hidden", position: "relative", flexShrink: 0 }}>
                <img src="/OIP.jpg" alt="Mission" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(174,36,38,0.5) 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: 20, left: 24, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: R, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Target size={22} color="#fff" strokeWidth={1.8} />
                  </div>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700 }}>Our Mission</span>
                </div>
              </div>
              {/* Mission points */}
              <div style={{ padding: "32px 32px 36px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {[
                  { Icon: Clock,         text: "Deliver projects on time, every time" },
                  { Icon: Hammer,        text: "Maintain superior construction standards" },
                  { Icon: FileCheck,     text: "Ensure transparent documentation" },
                  { Icon: HeartHandshake,text: "Provide excellent after-sales support" },
                ].map(({ Icon, text }, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: i < 3 ? 20 : 0 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: `rgba(174,36,38,0.09)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <Icon size={18} color={R} strokeWidth={1.7} />
                    </div>
                    <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.7, margin: 0, paddingTop: 8 }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.vm-grid{grid-template-columns:1fr!important}}.vm-card-reveal{height:100%}`}</style>
    </section>
  );
}

// ─── 4. ANIMATED COUNTERS ─────────────────────────────────────────────────────
function StatsSection() {
  const [ref, inView] = useInView(0.2);
  const s1 = useCounter(2000, inView);
  const s2 = useCounter(20,  inView);
  const s3 = useCounter(7,   inView);

  const stats = [
    { num: s1, suffix: "+", label: "Happy Families",       sub: "Across our projects" },
    { num: s2, suffix: "+", label: "Years Experience",      sub: "In real estate" },
    { num: s3, suffix: "+", label: "Projects Delivered",    sub: "On time" },
  ];

  return (
    <section ref={ref} style={{ background: R, padding: "80px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "120%", height: "120%", background: "radial-gradient(ellipse,rgba(255,255,255,0.06) 0%,transparent 65%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 40, position: "relative", zIndex: 1 }} className="stats-grid">
        {stats.map((s, i) => (
          <div key={s.label} style={{ textAlign: "center", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.2)" : "none", paddingRight: i < stats.length - 1 ? 24 : 0 }} className="stat-item">
            <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(40px,5vw,64px)", fontWeight: 700, lineHeight: 1 }}>
              {s.num}{s.suffix}
            </div>
            <div style={{ color: "rgba(255,255,255,0.9)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 600, marginTop: 12 }}>{s.label}</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:600px){.stat-item{border-right:none!important;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:28px;margin-bottom:8px}}`}</style>
    </section>
  );
}

// ─── 5. CORE VALUES ───────────────────────────────────────────────────────────
function CoreValues() {
  const values = [
    { Icon: ShieldCheck,  title: "Integrity",      desc: "We operate with complete transparency — from pricing to documentation. No hidden costs, no surprises." },
    { Icon: Award,        title: "Quality",         desc: "Every material, every finish, every detail is chosen to meet the highest construction standards." },
    { Icon: Users,        title: "Customer First",  desc: "Our homebuyers are our priority. From site visit to post-handover, we're with you every step of the way." },
    { Icon: TrendingUp,   title: "Innovation",      desc: "We embrace modern design, sustainable practices, and smart layouts to build homes that stand the test of time." },
    { Icon: Clock,        title: "Timely Delivery", desc: "We respect your time. Our track record speaks for itself — on-time delivery is a promise we keep." },
    { Icon: MapPin,       title: "Right Locations", desc: "We carefully select project locations with future growth potential, connectivity, and livability in mind." },
  ];

  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>What We Stand For</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Our Core <span style={{ color: R }}>Values</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto" }}>
              These principles are not just words — they shape every decision we make at Wonder Group.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "stretch" }} className="cv-grid">
          {values.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07} className="cv-card-reveal">
              <div style={{ background: BG, borderRadius: 18, padding: "36px 32px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", cursor: "default", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.12)`;
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`;
                  e.currentTarget.querySelector(".cv-bar").style.width = "100%";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)";
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`;
                  e.currentTarget.querySelector(".cv-bar").style.width = "0%";
                }}
              >
                <div className="cv-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 54, height: 54, borderRadius: 16, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, flexShrink: 0 }}>
                  <Icon size={26} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 21, fontWeight: 600, margin: "0 0 12px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0, flex: 1 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <style>{`.cv-card-reveal{height:100%}@media(max-width:900px){.cv-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:560px){.cv-grid{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  );
}

// ─── 6. TEAM PHOTO STRIP ─────────────────────────────────────────────────────
function TeamSection() {
  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>The People Behind</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Building With <span style={{ color: R }}>Passion</span>
            </h2>
          </div>
        </Reveal>

        {/* Wide team image */}
        <Reveal>
          <div style={{ borderRadius: 24, overflow: "hidden", position: "relative", boxShadow: "0 32px 80px rgba(0,0,0,0.12)", marginBottom: 48 }}>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80" alt="Wonder Group Team" style={{ width: "100%", height: 420, objectFit: "cover", display: "block", transition: "transform 0.8s ease" }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.03)"}
              onMouseLeave={(e) => e.target.style.transform = "none"}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(174,36,38,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", top: "50%", left: 56, transform: "translateY(-50%)", maxWidth: 400 }}>
              <h3 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.25 }}>
                A Team That Cares About Your Home
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.8 }}>
                Our architects, engineers, and customer service teams work hand-in-hand to ensure every Wonder Group home is delivered with pride.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-column sub images */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
          {[
            { img: "/column-work.jpeg", label: "Engineering Excellence" },
            { img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80", label: "Architectural Design" },
            { img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80", label: "Customer Support" },
          ].map((item) => (
            <Reveal key={item.label}>
              <div style={{ borderRadius: 18, overflow: "hidden", position: "relative", aspectRatio: "4/3", boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
                onMouseEnter={(e) => { e.currentTarget.querySelector(".team-img").style.transform = "scale(1.06)"; e.currentTarget.querySelector(".team-overlay").style.opacity = "1"; }}
                onMouseLeave={(e) => { e.currentTarget.querySelector(".team-img").style.transform = "scale(1)"; e.currentTarget.querySelector(".team-overlay").style.opacity = "0.6"; }}
              >
                <img className="team-img" src={item.img} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
                <div className="team-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 60%)", opacity: 0.6, transition: "opacity 0.4s" }} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 20px" }}>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 17, fontWeight: 600 }}>{item.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 7. CTA STRIP ─────────────────────────────────────────────────────────────
function AboutCTA() {
  return (
    <section style={{ background: INK, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      {/* Background texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=20)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.08 }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "120%", height: "120%", background: `radial-gradient(ellipse,rgba(174,36,38,0.18) 0%,transparent 65%)`, pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionLabel light>Experience Wonder Group</SectionLabel>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Ready to Find Your<br /><span style={{ color: R }}>Forever Home?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.62)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Visit Wonder Kutumb in Neemrana and experience the quality of Wonder Group firsthand. Our team is ready to guide you.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: R, color: "#fff", textDecoration: "none", padding: "15px 40px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 32px rgba(174,36,38,0.5)`, transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
            >Book a Site Visit</a>
            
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="about-footer-grid">
          <div>
            <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain", marginBottom: 20 }} onError={(e) => e.target.style.display = "none"} />
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, maxWidth: 300 }}>Premium 1 & 2 BHK residences in Neemrana — redefining family living in Rajasthan's growth corridor.</p>
          </div>
          {[{ title: "Quick Links", links: FOOTER_LINKS.slice(0, 5) }, { title: "More", links: FOOTER_LINKS.slice(5) }].map((col) => (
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
          <p style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, margin: 0 }}>© 2025 Wonder Group. All rights reserved. | RERA Approved</p>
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
      <style>{`@media(max-width:768px){.about-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "aboutFloatPulse 3s ease-in-out infinite",
      }}
    >
      <span style={{ flexShrink: 0, display: "flex" }}>
        <BadgeCheck size={20} color="#fff" strokeWidth={2} />
      </span>
      <span style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(-8px)", transition: "all 0.3s ease 0.05s", overflow: "hidden" }}>
        Download Brochure
      </span>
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
  @keyframes aboutFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder,textarea::placeholder{color:#aaa}
`;

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <AboutHero />
        <WhoWeAre />
        <VisionMission />
        <StatsSection />
        <CoreValues />
        <TeamSection />
        <AboutCTA />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}