import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, Star,
  Quote, BadgeCheck, Users, ThumbsUp, Heart,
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

// ─── GENERIC PROFILE AVATAR ───────────────────────────────────────────────────
const AVATAR_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23d4d8df'/%3E%3Ccircle cx='50' cy='36' r='22' fill='%23a0a8b4'/%3E%3Cellipse cx='50' cy='96' rx='38' ry='30' fill='%23a0a8b4'/%3E%3C/svg%3E";

// ─── TESTIMONIALS DATA (sourced from Google Reviews) ─────────────────────────
const TESTIMONIALS = [
  {
    name: "Vishal Bairwa",
    role: "Google Review",
    avatar: "VB",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Very good infrastructure. Affordable and best price flats.",
    category: "Value",
    featured: true,
  },
  {
    name: "Ashok Kumar Jain",
    role: "Google Review",
    avatar: "AJ",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Wonder Kutumb site par aaj mandir mai Hanuman ji ki pratima ki sthapna pooja dhoom dham se hua.",
    category: "Community",
    featured: true,
  },
  {
    name: "Pradeep Adhikari",
    role: "Google Review",
    avatar: "PA",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 4,
    quote: "Good silent place...near to Highway..backside greenery. Society under construction...",
    category: "Location",
    featured: true,
  },
  {
    name: "Harman Singh",
    role: "Google Review",
    avatar: "HS",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Peaceful location…",
    category: "Location",
    featured: false,
  },
  {
    name: "Abhishekk Thakur",
    role: "Google Review",
    avatar: "AT",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Reasonable rooms available for family in Neemrana.",
    category: "Value",
    featured: false,
  },
  {
    name: "Jaswant Kumar Dhaked",
    role: "Google Review",
    avatar: "JD",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Nice place, new construction on ready, other apartment.",
    category: "Construction",
    featured: false,
  },
  {
    name: "Deepak Shekhawat",
    role: "Google Review",
    avatar: "DS",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 5,
    quote: "Work going good, no doubt final results are great 👍 🥳",
    category: "Construction",
    featured: false,
  },
  {
    name: "Arvendra Singh Rajput",
    role: "Google Review",
    avatar: "AR",
    avatarImg: AVATAR_PLACEHOLDER,
    rating: 4,
    quote: "Great.",
    category: "Experience",
    featured: false,
  },
];

const AVG_RATING = (TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length).toFixed(1);

const CATEGORIES = ["All", "Location", "Value", "Construction", "Experience", "Community"];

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

// Star rating renderer
function Stars({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} color="#f59e0b" fill="#f59e0b" />
      ))}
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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="tm-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="tm-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="tm-hamburger">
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
      <style>{`@media(max-width:960px){.tm-desktop-nav{display:none!important}.tm-nav-cta{display:none!important}.tm-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png)`,
        backgroundSize: "cover", backgroundPosition: "center",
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
          <span style={{ color: R }}>Testimonials</span>
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Trusted by Hundreds of Families
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,6vw,70px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              What Our{" "}
              <span style={{ color: R }}>Customers</span>
              {" "}Say
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 560, margin: "0 auto 28px" }}>
              Real experiences from real homeowners and investors who chose Wonder Kutumb as their home and investment.
            </p>
            {/* Rating summary */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 50, padding: "10px 24px" }}>
              <Stars count={5} />
              <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700 }}>{AVG_RATING}</span>
              <span style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>from {TESTIMONIALS.length}+ Google reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. STATS STRIP ───────────────────────────────────────────────────────────
function StatsStrip() {
  const stats = [
    { Icon: Users,    val: "500+",  label: "Happy Families" },
    { Icon: Star,     val: AVG_RATING, label: "Average Rating" },
    { Icon: ThumbsUp, val: "98%",   label: "Satisfaction Rate" },
    { Icon: Heart,    val: "100%",  label: "Would Recommend" },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }} className="tm-stats-strip">
        {stats.map((s, i) => (
          <div key={s.label} style={{ padding: "28px 24px", textAlign: "center", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.16)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
              <s.Icon size={18} color={R} strokeWidth={1.8} />
            </div>
            <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(24px,2.8vw,38px)", fontWeight: 700, lineHeight: 1 }}>{s.val}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, marginTop: 7, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:580px){.tm-stats-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. FEATURED 3 (top reviews large cards) ─────────────────────────────────
function FeaturedTestimonials() {
  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Top Reviews</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Featured <span style={{ color: R }}>Testimonials</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }} className="featured-grid">
          {TESTIMONIALS.filter((t) => t.featured).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div style={{
                background: i === 1 ? INK : BG,
                borderRadius: 24, padding: "40px 36px",
                border: i === 1 ? "none" : `1px solid rgba(174,36,38,0.1)`,
                boxShadow: i === 1 ? "0 32px 80px rgba(0,0,0,0.22)" : "0 4px 24px rgba(0,0,0,0.06)",
                position: "relative", overflow: "hidden",
                transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
                display: "flex", flexDirection: "column",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = i === 1 ? "0 40px 100px rgba(0,0,0,0.3)" : `0 24px 60px rgba(174,36,38,0.12)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = i === 1 ? "0 32px 80px rgba(0,0,0,0.22)" : "0 4px 24px rgba(0,0,0,0.06)"; }}
              >
                {/* Red top bar for centre card */}
                {i === 1 && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: R }} />}

                {/* Category pill */}
                <div style={{ marginBottom: 24 }}>
                  <span style={{ background: `rgba(174,36,38,${i === 1 ? "0.25" : "0.08"})`, color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 20 }}>{t.category}</span>
                </div>

                {/* Quote icon */}
                <Quote size={36} color={R} style={{ opacity: 0.25, marginBottom: 20 }} />

                {/* Quote text */}
                <p style={{ color: i === 1 ? "rgba(255,255,255,0.8)" : INK2, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(15px,1.6vw,18px)", lineHeight: 1.75, margin: "0 0 32px", fontStyle: "italic", flex: 1 }}>
                  "{t.quote}"
                </p>

                {/* Stars */}
                <div style={{ marginBottom: 20 }}>
                  <Stars count={t.rating} />
                </div>

                {/* Reviewer */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 20, borderTop: `1px solid ${i === 1 ? "rgba(255,255,255,0.08)" : "rgba(174,36,38,0.08)"}` }}>
                  <img src={t.avatarImg} alt={t.name} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover", border: `2px solid ${i === 1 ? "rgba(174,36,38,0.5)" : BORDER}` }} />
                  <div>
                    <div style={{ color: i === 1 ? "#fff" : INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700 }}>{t.name}</div>
                    <div style={{ color: i === 1 ? "rgba(255,255,255,0.4)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12 }}>{t.role}</div>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <BadgeCheck size={20} color={R} strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.featured-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 4. ALL REVIEWS (filterable) ──────────────────────────────────────────────
function AllReviews() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.category === activeCategory);

  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>All Reviews</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 40px" }}>
              Every <span style={{ color: R }}>Story</span>
            </h2>

            {/* Category filter */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {CATEGORIES.map((cat) => {
                const count = cat === "All" ? TESTIMONIALS.length : TESTIMONIALS.filter((t) => t.category === cat).length;
                if (count === 0) return null;
                const isActive = activeCategory === cat;
                return (
                  <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                    background: isActive ? R : BG,
                    border: isActive ? "none" : `1px solid rgba(174,36,38,0.15)`,
                    color: isActive ? "#fff" : INK2,
                    padding: "9px 20px", borderRadius: 50,
                    fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600,
                    cursor: "pointer", transition: "all 0.3s",
                    letterSpacing: "0.04em",
                    boxShadow: isActive ? `0 6px 20px rgba(174,36,38,0.35)` : "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    {cat}
                    <span style={{ background: isActive ? "rgba(255,255,255,0.25)" : "rgba(174,36,38,0.1)", color: isActive ? "#fff" : R, fontSize: 10, fontWeight: 700, padding: "1px 7px", borderRadius: 20 }}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {filtered.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={(i % 4) * 0.07}>
              <div style={{
                background: BG, borderRadius: 20, padding: "32px 30px",
                border: `1px solid rgba(174,36,38,0.1)`,
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
                position: "relative", overflow: "hidden",
                display: "flex", flexDirection: "column",
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 56px rgba(174,36,38,0.12)`;
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.28)`;
                  e.currentTarget.querySelector(".rv-bar").style.width = "100%";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                  e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`;
                  e.currentTarget.querySelector(".rv-bar").style.width = "0%";
                }}
              >
                <div className="rv-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />

                {/* Top row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                  <Stars count={t.rating} />
                  <span style={{ background: `rgba(174,36,38,0.08)`, color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "3px 10px", borderRadius: 20 }}>{t.category}</span>
                </div>

                {/* Quote */}
                <div style={{ position: "relative", flex: 1, marginBottom: 24 }}>
                  <Quote size={28} color={R} style={{ opacity: 0.18, position: "absolute", top: -4, left: -4 }} />
                  <p style={{ color: INK2, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 15, lineHeight: 1.8, margin: 0, fontStyle: "italic", paddingLeft: 8 }}>
                    "{t.quote}"
                  </p>
                </div>

                {/* Reviewer */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 18, borderTop: `1px solid rgba(174,36,38,0.07)` }}>
                  <img src={t.avatarImg} alt={t.name} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: `2px solid ${BORDER}`, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                    <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, marginTop: 2 }}>{t.role}</div>
                  </div>
                  <BadgeCheck size={18} color={R} strokeWidth={1.8} style={{ flexShrink: 0 }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 16 }}>No reviews in this category yet.</div>
        )}
      </div>
    </section>
  );
}

// ─── 5. TRUST METRICS ─────────────────────────────────────────────────────────
function TrustSection() {
  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Our Promise</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Why Families <span style={{ color: R }}>Trust Us</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, alignItems: "stretch" }} className="ts-grid">
          {[
            { Icon: BadgeCheck, title: "RERA Approved",          desc: "Fully registered and compliant with all RERA regulations for complete buyer protection." },
            { Icon: ThumbsUp,   title: "On-Time Delivery",       desc: "We have a consistent track record of delivering projects on or ahead of the promised schedule." },
            { Icon: Users,      title: "500+ Happy Families",    desc: "Hundreds of families across Rajasthan trust Wonder Group for their dream home." },
            { Icon: Heart,      title: "After-Sales Support",    desc: "Our dedicated support team stays with you long after possession for any concerns." },
          ].map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="ts-card-reveal">
              <div style={{ background: BG, borderRadius: 18, padding: "36px 30px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", textAlign: "center", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.querySelector(".ts-bar").style.width = "100%"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector(".ts-bar").style.width = "0%"; }}
              >
                <div className="ts-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 60, height: 60, borderRadius: 18, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 22px", flexShrink: 0 }}>
                  <Icon size={28} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 19, fontWeight: 700, margin: "0 0 12px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0, flex: 1 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <style>{`.ts-card-reveal{height:100%}@media(max-width:900px){.ts-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:480px){.ts-grid{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  );
}

// ─── 7. CTA ───────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ background: R, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "130%", height: "130%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Join Our Happy Families
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Hundreds of families have already made Wonder Kutumb their home. Be the next happy family to write your own success story.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="tm-footer-grid">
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
      <style>{`@media(max-width:768px){.tm-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "tmFloatPulse 3s ease-in-out infinite",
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
  @keyframes tmFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.3)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function TestimonialsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <StatsStrip />
        <FeaturedTestimonials />
        <AllReviews />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}