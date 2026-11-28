import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, CheckCircle2,
  Clock, Hammer, Layers, Calendar, BadgeCheck,
  HardHat, LayoutGrid, Ruler, Camera, Bell, FileText,
  TrendingUp, ShieldCheck, Building,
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

// ─── STATUS COLORS ────────────────────────────────────────────────────────────
const STATUS = {
  done:     { bg: "rgba(22,163,74,0.1)",   border: "rgba(22,163,74,0.3)",   text: "#16a34a", dot: "#16a34a", label: "Completed" },
  ongoing:  { bg: "rgba(174,36,38,0.08)",  border: "rgba(174,36,38,0.3)",   text: R,          dot: R,          label: "Ongoing" },
  progress: { bg: "rgba(234,179,8,0.08)",  border: "rgba(234,179,8,0.3)",   text: "#b45309",  dot: "#d97706",  label: "In Progress" },
  upcoming: { bg: "rgba(148,163,184,0.1)", border: "rgba(148,163,184,0.3)", text: INK3,        dot: INK3,        label: "Upcoming" },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const MILESTONES = [
  {
    phase: "Tower 1 · E1",
    title: "1 BHK Tower",
    status: "done",
    percent: 100,
    date: "100% Completed",
    Icon: BadgeCheck,
    img: "/E1-main.jpeg",
    desc: "100% completed, ready to move.",
    items: [
      { label: "Structure complete",  done: true },
      { label: "Masonry done",        done: true },
      { label: "Internal finishing",  done: true },
      { label: "Ready for possession",done: true },
    ],
  },
  {
    phase: "Tower 2 · L1",
    title: "2 BHK Tower",
    status: "ongoing",
    percent: 90,
    date: "90% Complete – Finishing Stage",
    Icon: Building,
    img: "https://wondermegacity.com/wonderkutumb_gallery/L1.jpeg",
    desc: "L1 Tower is 90% complete. Structure and masonry are fully done. Only internal and external finishing work remains before possession.",
    items: [
      { label: "Structure complete", done: true },
      { label: "Masonry done",       done: true },
      { label: "Tiling in progress", done: true },
      { label: "Finishing underway", done: false },
    ],
  },
  {
    phase: "Tower 3 · L2",
    title: "2 BHK Tower",
    status: "progress",
    percent: 60,
    date: "60% Complete – Brickwork Ongoing",
    Icon: LayoutGrid,
    img: "https://wondermegacity.com/wonderkutumb_gallery/L2.jpeg",
    desc: "L2 Tower is 60% complete. RCC structure is up and active brickwork is underway across all floors.",
    items: [
      { label: "Structure complete", done: true },
      { label: "Brickwork ongoing",  done: true },
      { label: "Lintel work",        done: false },
      { label: "Plumbing prep",      done: false },
    ],
  },
  {
    phase: "Tower 4 · E2",
    title: "1 BHK Tower",
    status: "progress",
    percent: 10,
    date: "10% Complete – Foundation Done",
    Icon: Layers,
    img: "https://images.unsplash.com/photo-1640101086894-7d70c3e70179?w=800&q=85",
    desc: "E2 Tower foundation is complete. Pile foundation, plinth beam, and anti-termite treatment are done. Superstructure work is commencing.",
    items: [
      { label: "Foundation complete",    done: true },
      { label: "Plinth beam done",       done: false },
      { label: "Anti-termite treatment", done: false },
      { label: "Superstructure starting",done: false },
    ],
  },
];

const UPDATES = [
  {
    date: "December 2024",
    title: "Slab Casting — Floor 5 Completed",
    desc: "Fifth-floor slab casting completed successfully across Tower A. Structure work progressing ahead of schedule.",
    img: "/foundation.jpeg",
    tag: "Structure",
  },
  {
    date: "October 2024",
    title: "Brickwork Commenced — Ground Floor",
    desc: "Internal and external brickwork initiated on ground and first floors of Tower A following slab completion.",
    img: "/brickwork.jpeg",
    tag: "Masonry",
  },
  {
    date: "August 2024",
    title: "Column Work — All Towers Underway",
    desc: "Column casting progressing on all towers simultaneously. Reinforcement bars and shuttering in place.",
    img: "/column-work.jpeg",
    tag: "Structure",
  },
  {
    date: "June 2024",
    title: "Foundation Work — 100% Complete",
    desc: "Pile foundation, plinth beam, and anti-termite treatment fully completed across the entire project site.",
    img: "https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg",
    tag: "Foundation",
  },
];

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

function useProgressBar(target, inView, duration = 1400) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!inView || target === 0) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setWidth(target); clearInterval(timer); }
      else setWidth(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return width;
}

// ─── REVEAL ───────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "", direction = "up" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(44px)", left: "translateX(-48px)", right: "translateX(48px)" };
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
  const base = { color: solid ? INK2 : "rgba(255,255,255,0.9)", textDecoration: "none", fontSize: 11.5, fontWeight: 500, letterSpacing: "0.05em", padding: "6px 9px", borderRadius: 6, textTransform: "uppercase", transition: "color 0.25s, background 0.25s", display: "block", fontFamily: "'DM Sans',sans-serif" };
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
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: solid ? "rgba(255,255,255,0.97)" : "transparent", backdropFilter: solid ? "blur(16px)" : "none", borderBottom: solid ? `1px solid ${BORDER}` : "none", boxShadow: solid ? "0 2px 24px rgba(0,0,0,0.06)" : "none", transition: "all 0.5s cubic-bezier(.22,1,.36,1)", padding: "0 2rem" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src={LOGO} alt="Wonder Kutumb" style={{ height: 46, objectFit: "contain" }} onError={(e) => { e.target.style.display = "none"; }} />
        </Link>
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="cs-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="cs-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="cs-hamburger">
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
      <style>{`@media(max-width:960px){.cs-desktop-nav{display:none!important}.cs-nav-cta{display:none!important}.cs-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80)`,
        backgroundSize: "cover", backgroundPosition: "center 40%",
        transform: ready ? "scale(1.03)" : "scale(1.1)",
        transition: "transform 7s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(174,36,38,0.35) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,transparent,${R},transparent)`, zIndex: 2 }} />

      {/* Breadcrumb */}
      <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          <a href="/" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => e.target.style.color = "#fff"}
            onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.55)"}
          >Home</a>
          <ChevronRight size={14} />
          <span style={{ color: R }}>Construction Status</span>
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,5.5vw,64px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Construction Update –{" "}
              <span style={{ color: R }}>Wonder Kutumb</span>
              <br />Neemrana
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 580, margin: "0 auto" }}>
              Transparent, real-time construction progress updates for all our homebuyers.
            </p>
          </div>

          {/* Live status pills */}
          <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.9s ease 0.65s", display: "flex", justifyContent: "center", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            {[
              { label: "Foundation", status: "Completed",   color: "#16a34a" },
              { label: "Structure",  status: "Ongoing",    color: R },
              { label: "Brickwork",  status: "In Progress", color: "#d97706" },
            ].map((pill) => (
              <div key={pill.label} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 30, padding: "7px 18px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: pill.color, animation: pill.color === R || pill.color === "#d97706" ? "statusPulse 2s ease-in-out infinite" : "none" }} />
                <span style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans',sans-serif", fontSize: 11 }}>{pill.label}:</span>
                <span style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700 }}>{pill.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. QUICK STATUS STRIP ─────────────────────────────────────────────────────
function StatusStrip() {
  const items = [
    { label: "Foundation",  val: "Completed",    color: "#16a34a" },
    { label: "Structure",   val: "Ongoing",      color: R },
    { label: "Brickwork",   val: "In Progress",  color: "#d97706" },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)" }} className="status-strip">
        {items.map((s, i) => (
          <div key={s.label} style={{ padding: "26px 24px", borderRight: i < items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", display: "flex", alignItems: "center", gap: 14, transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.16)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color, flexShrink: 0, boxShadow: (s.color === R || s.color === "#d97706") ? `0 0 0 4px ${s.color}22` : "none", animation: (s.color === R || s.color === "#d97706") ? "statusPulse 2s ease-in-out infinite" : "none" }} />
            <div>
              <div style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>{s.label}</div>
              <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600 }}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:580px){.status-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. PROGRESS BAR CARD ─────────────────────────────────────────────────────
function ProgressCard({ m, index }) {
  const [ref, inView] = useInView(0.15);
  const width = useProgressBar(m.percent, inView);
  const s = STATUS[m.status];

  return (
    <div ref={ref} style={{ height: "100%" }}>
      <Reveal delay={index * 0.07} className="ms-card-reveal">
        <div style={{
          background: BG, borderRadius: 20,
          border: `1px solid rgba(174,36,38,0.1)`,
          boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
          overflow: "hidden",
          transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
          height: "100%", display: "flex", flexDirection: "column",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 20px 56px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.28)`; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.05)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; }}
        >
          {/* Tower image */}
          <div style={{ height: 240, overflow: "hidden", flexShrink: 0 }}>
            <img src={m.img} alt={m.phase} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            />
          </div>

          {/* Progress bar + status badge row */}
          <div style={{ display: "flex", alignItems: "center", gap: 0, flexShrink: 0 }}>
            <div style={{ flex: 1, height: 5, background: `rgba(174,36,38,0.08)`, position: "relative" }}>
              <div style={{ position: "absolute", top: 0, left: 0, height: "100%", width: `${width}%`, background: s.dot, transition: "width 1.4s cubic-bezier(.22,1,.36,1)" }} />
            </div>
          </div>
          <div style={{ padding: "10px 20px 10px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid rgba(174,36,38,0.07)`, flexShrink: 0 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: s.dot, animation: (m.status === "ongoing" || m.status === "progress") ? "statusPulse 2s ease-in-out infinite" : "none" }} />
            <span style={{ color: s.text, fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", flex: 1 }}>{s.label}</span>
            <span style={{ color: s.text, fontFamily: "'Playfair Display',serif", fontSize: 15, fontWeight: 700 }}>{m.percent}%</span>
          </div>

          <div style={{ padding: "28px 28px 32px", flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Header row */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: 15, background: `${s.bg}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <m.Icon size={24} color={s.dot} strokeWidth={1.6} />
                </div>
                <div>
                  <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>{m.phase}</div>
                  <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(17px,2vw,22px)", fontWeight: 700, margin: 0 }}>{m.title}</h3>
                </div>
              </div>
            </div>

            {/* Date */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
              <Calendar size={14} color={INK3} strokeWidth={1.8} />
              <span style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>{m.date}</span>
            </div>

            {/* Desc */}
            <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: "0 0 22px", flex: 1, whiteSpace: "pre-line" }}>{m.desc}</p>


            {/* Checklist */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {m.items.map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {item.done
                    ? <CheckCircle2 size={15} color="#16a34a" strokeWidth={2} style={{ flexShrink: 0 }} />
                    : <div style={{ width: 15, height: 15, borderRadius: "50%", border: `1.5px solid ${m.status === "upcoming" ? INK3 : s.dot}`, flexShrink: 0 }} />
                  }
                  <span style={{ color: item.done ? INK2 : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12 }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// ─── 4. MILESTONES SECTION ────────────────────────────────────────────────────
function MilestonesSection() {
  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Tower by Tower</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 18px" }}>
              Construction <span style={{ color: R }}>Milestones</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              Live progress of all four towers — see exactly where each building stands today.
            </p>
          </div>
        </Reveal>

        {/* Legend */}
        <Reveal delay={0.05}>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
            {Object.entries(STATUS).map(([key, val]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: val.dot }} />
                <span style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.06em" }}>{val.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, alignItems: "stretch" }} className="ms-grid">
          {MILESTONES.map((m, i) => (
            <ProgressCard key={m.title} m={m} index={i} />
          ))}
        </div>
      </div>
      <style>{`.ms-card-reveal{height:100%}@media(max-width:600px){.ms-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 5. VERTICAL TIMELINE ─────────────────────────────────────────────────────
// ─── 6. PHOTO UPDATES ─────────────────────────────────────────────────────────
function PhotoUpdates() {
  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Site Photos</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Construction <span style={{ color: R }}>Updates</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              Regular updates available for all registered buyers. New photos added monthly.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {UPDATES.map((u, i) => (
            <Reveal key={u.title} delay={i * 0.08}>
              <div style={{ background: BG, borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: `1px solid rgba(174,36,38,0.08)`, transition: "all 0.4s cubic-bezier(.22,1,.36,1)" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 56px rgba(174,36,38,0.12)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.25)`; e.currentTarget.querySelector(".pu-img").style.transform = "scale(1.06)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.07)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.08)`; e.currentTarget.querySelector(".pu-img").style.transform = "scale(1)"; }}
              >
                <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                  <img className="pu-img" src={u.img} alt={u.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                  <div style={{ position: "absolute", top: 14, right: 14, background: R, borderRadius: 20, padding: "4px 12px" }}>
                    <span style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{u.tag}</span>
                  </div>
                  <div style={{ position: "absolute", bottom: 12, left: 16, display: "flex", alignItems: "center", gap: 6 }}>
                    <Camera size={13} color="rgba(255,255,255,0.7)" />
                    <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans',sans-serif", fontSize: 11 }}>{u.date}</span>
                  </div>
                </div>
                <div style={{ padding: "22px 24px 28px" }}>
                  <h4 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 17, fontWeight: 600, margin: "0 0 10px" }}>{u.title}</h4>
                  <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{u.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 7. BUYER ASSURANCE ───────────────────────────────────────────────────────
function BuyerAssurance() {
  const items = [
    { Icon: Bell,       title: "Regular Updates",      desc: "Registered buyers receive monthly SMS and email updates on construction progress." },
    { Icon: Camera,     title: "Site Visit Allowed",   desc: "Schedule a site visit any time to see the construction progress firsthand with our team." },
    { Icon: FileText,   title: "Transparent Reports",  desc: "Detailed monthly construction reports available to all registered homebuyers." },
    { Icon: ShieldCheck,title: "RERA Compliant",       desc: "All construction timelines and updates are reported to RERA as per regulatory requirements." },
    { Icon: TrendingUp, title: "On Schedule",          desc: "Construction is progressing actively with no delays reported to date." },
    { Icon: Hammer,     title: "Quality Assurance",    desc: "Regular third-party quality checks ensure construction meets premium standards at every stage." },
  ];

  return (
    <section style={{ background: INK, padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "120%", height: "120%", background: `radial-gradient(ellipse,rgba(174,36,38,0.15) 0%,transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel light>Buyer Promise</SectionLabel>
            <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 18px" }}>
              Our Commitment to <span style={{ color: R }}>Buyers</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              We believe in full transparency. Every buyer deserves to know exactly where their home stands.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, alignItems: "stretch" }} className="ba-grid">
          {items.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07} className="ba-card-reveal">
              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 18, padding: "32px 28px", border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.35s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(174,36,38,0.12)"; e.currentTarget.style.borderColor = "rgba(174,36,38,0.3)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.querySelector(".ba-bar").style.width = "100%"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "none"; e.currentTarget.querySelector(".ba-bar").style.width = "0%"; }}
              >
                <div className="ba-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(174,36,38,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, flexShrink: 0 }}>
                  <Icon size={24} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, margin: "0 0 10px" }}>{title}</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.8, margin: 0, flex: 1 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`.ba-card-reveal{height:100%}@media(max-width:900px){.ba-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:560px){.ba-grid{grid-template-columns:1fr!important}}`}</style>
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
            See the Progress in Person
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Book a site visit and walk through the live construction site with our team — see exactly where your home is being built.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="cs-footer-grid">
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
      <style>{`@media(max-width:768px){.cs-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "csFloatPulse 3s ease-in-out infinite",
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
  @keyframes csFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  @keyframes statusPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.6;transform:scale(1.3)}}
  ::selection{background:rgba(174,36,38,0.15)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function ConstructionStatusPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <StatusStrip />
        <MilestonesSection />
        <PhotoUpdates />
        <BuyerAssurance />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}