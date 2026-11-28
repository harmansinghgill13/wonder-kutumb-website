import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, Plus, Minus,
  BadgeCheck, Route, Landmark, TrendingUp, Building2,
  Search, MessageCircle, Mail, HelpCircle,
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

// ─── FAQ DATA ─────────────────────────────────────────────────────────────────
const FAQS = [
  {
    id: 1,
    category: "Legal & Approvals",
    Icon: BadgeCheck,
    q: "Is Wonder Kutumb RERA registered?",
    a: "Yes, Wonder Kutumb is a fully RERA-approved residential project. All documentation is transparent, compliant with Rajasthan RERA regulations, and available for buyer verification. You can check the RERA registration number on the official RERA Rajasthan portal for complete peace of mind.",
  },
  {
    id: 2,
    category: "Location",
    Icon: Route,
    q: "How far is the project from NH-48?",
    a: "Wonder Kutumb is located only 2 km from the Delhi–Jaipur Highway (NH-48), making daily commutes to the industrial zones and nearby towns extremely convenient. The excellent road connectivity also ensures quick access to Gurugram (85 km) and Jaipur (150 km).",
  },
  {
    id: 3,
    category: "Financing",
    Icon: Landmark,
    q: "Are bank loans available for Wonder Kutumb?",
    a: "Yes, home loans are available from all leading banks and financial institutions. Our dedicated finance team will assist you through the entire loan process — from eligibility checks to final disbursement — at no extra cost.",
  },
  {
    id: 4,
    category: "Investment",
    Icon: TrendingUp,
    q: "Why invest in Neemrana?",
    a: "Neemrana is one of India's fastest-growing industrial corridors. It benefits from the RIICO Industrial Area, the Delhi–Mumbai Industrial Corridor (DMIC), and a large Japanese Industrial Zone — the largest outside Japan. These factors drive consistent employment growth, which in turn fuels rising demand for residential housing. Property prices here remain significantly more affordable than Gurugram or Bhiwadi, making it an excellent opportunity for long-term capital appreciation.",
  },
  {
    id: 5,
    category: "Configurations",
    Icon: Building2,
    q: "What flat configurations are available at Wonder Kutumb?",
    a: "Wonder Kutumb offers thoughtfully designed 2 BHK and 3 BHK apartments. The 2 BHK units range from 950–1,100 sq. ft. and are ideal for small and medium families. The 3 BHK units range from 1,350–1,600 sq. ft. and are perfect for growing families seeking extra space, wider balconies, and premium finishes.",
  },
  {
    id: 6,
    category: "Amenities",
    Icon: Home,
    q: "What amenities are available at Wonder Kutumb?",
    a: "Wonder Kutumb offers a wide range of modern amenities including a fully equipped gym, swimming pool, indoor games room, yoga and meditation area, multipurpose hall, jogging track, children's play area, landscaped gardens, senior citizen sitting zones, 24×7 security, CCTV surveillance, fire safety system, covered parking, and uninterrupted power backup.",
  },
  {
    id: 7,
    category: "Location",
    Icon: Route,
    q: "What schools and hospitals are near Wonder Kutumb?",
    a: "Raath International School is located within walking distance of the project — making it ideal for families with school-going children. St. Xavier's School is 3 km away. For healthcare, Kailash Hospital and the Government Hospital are both within 3–4 km of the project site.",
  },
  {
    id: 8,
    category: "Legal & Approvals",
    Icon: BadgeCheck,
    q: "What is the current construction status?",
    a: "Construction is progressing actively — E1 Tower is 100% complete, L1 Tower is 90% complete, L2 Tower is 60% complete, and E2 Tower foundation is done. Regular construction updates are shared with registered buyers.",
  },
  {
    id: 9,
    category: "Financing",
    Icon: Landmark,
    q: "What is the payment plan for Wonder Kutumb?",
    a: "Wonder Kutumb follows a flexible construction-linked payment plan. Buyers pay a booking amount to secure their unit, followed by easy installments tied to verified construction milestones. Our team also provides complete bank loan assistance to make the payment process as smooth as possible.",
  },
  {
    id: 10,
    category: "Investment",
    Icon: TrendingUp,
    q: "Is Wonder Kutumb a good investment for NRIs?",
    a: "Absolutely. Wonder Kutumb is an attractive investment option for NRIs due to its affordable pricing, strong rental yield potential (driven by the industrial workforce), and significant long-term appreciation prospects. Our team handles all documentation remotely and provides regular progress updates for buyers based abroad.",
  },
  {
    id: 11,
    category: "Configurations",
    Icon: Home,
    q: "Is Wonder Kutumb ready to move?",
    a: "Yes — Wonder Kutumb's E1 Tower (1 BHK) is fully complete and ready for immediate possession. The structure, masonry, internal finishing, and all external works are 100% done. Buyers can move in right away after completing the registration formalities. Our sales team is available to assist you with a site visit and guide you through the handover process.",
  },
];

const CATEGORIES = ["All", "Legal & Approvals", "Location", "Financing", "Investment", "Configurations", "Amenities"];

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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="fq-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="fq-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="fq-hamburger">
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
      <style>{`@media(max-width:960px){.fq-desktop-nav{display:none!important}.fq-nav-cta{display:none!important}.fq-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg)`,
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
          <span style={{ color: R }}>FAQs</span>
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(28px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.2s", marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(11px,1.5vw,13px)", letterSpacing: "0.35em", textTransform: "uppercase" }}>
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
              Wonder Kutumb, Neemrana
              <span style={{ height: 1, width: 28, background: R, display: "inline-block" }} />
            </span>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,6vw,70px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Frequently Asked{" "}
              <span style={{ color: R }}>Questions</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 560, margin: "0 auto" }}>
              Everything you need to know about Wonder Kutumb — answered clearly and honestly.
            </p>
          </div>
          {/* Quick count pills */}
          <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.9s ease 0.65s", display: "flex", justifyContent: "center", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            {CATEGORIES.slice(1).map((cat) => {
              const count = FAQS.filter((f) => f.category === cat).length;
              return (
                <div key={cat} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 30, padding: "6px 16px", display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700 }}>{count}</span>
                  <span style={{ color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans',sans-serif", fontSize: 11 }}>{cat}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. ACCORDION ITEM ────────────────────────────────────────────────────────
function AccordionItem({ faq, index, isOpen, onToggle }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <Reveal delay={index * 0.04}>
      <div style={{
        background: isOpen ? BG : BG,
        border: `1px solid ${isOpen ? `rgba(174,36,38,0.35)` : `rgba(174,36,38,0.1)`}`,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: isOpen ? `0 8px 40px rgba(174,36,38,0.1)` : "0 2px 12px rgba(0,0,0,0.04)",
        transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
        marginBottom: 16,
      }}>
        {/* Question row — clickable */}
        <button
          onClick={onToggle}
          style={{
            width: "100%", background: "none", border: "none",
            padding: "26px 28px", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 18,
            textAlign: "left",
          }}
        >
          {/* Number + Icon */}
          <div style={{ width: 48, height: 48, borderRadius: 13, background: isOpen ? R : `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.35s" }}>
            <faq.Icon size={22} color={isOpen ? "#fff" : R} strokeWidth={1.7} />
          </div>

          {/* Question text */}
          <div style={{ flex: 1 }}>
            <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 5 }}>
              Q{faq.id} · {faq.category}
            </div>
            <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(15px,1.8vw,20px)", fontWeight: 700, margin: 0, lineHeight: 1.3 }}>
              {faq.q}
            </h3>
          </div>

          {/* Toggle icon */}
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: isOpen ? `rgba(174,36,38,0.1)` : BG2, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `1px solid ${isOpen ? `rgba(174,36,38,0.3)` : `rgba(174,36,38,0.12)`}`, transition: "all 0.35s", transform: isOpen ? "rotate(0deg)" : "rotate(0deg)" }}>
            {isOpen
              ? <Minus size={16} color={R} strokeWidth={2.5} />
              : <Plus size={16} color={R} strokeWidth={2.5} />
            }
          </div>
        </button>

        {/* Answer — animated slide open */}
        <div style={{ height: `${height}px`, overflow: "hidden", transition: "height 0.45s cubic-bezier(.22,1,.36,1)" }}>
          <div ref={contentRef} style={{ padding: "0 28px 28px 94px" }}>
            <div style={{ height: 1, background: `rgba(174,36,38,0.1)`, marginBottom: 20 }} />
            <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 15, lineHeight: 1.9, margin: 0 }}>
              {faq.a}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ─── 3. MAIN FAQ SECTION ──────────────────────────────────────────────────────
function FAQSection() {
  const [openId, setOpenId] = useState(1); // first open by default
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = FAQS.filter((f) => {
    const matchCat = activeCategory === "All" || f.category === activeCategory;
    const matchSearch = searchQuery === "" ||
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Your Questions Answered</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 40px" }}>
              Browse <span style={{ color: R }}>FAQs</span>
            </h2>

            {/* Search bar */}
            <div style={{ position: "relative", maxWidth: 520, margin: "0 auto 32px" }}>
              <Search size={18} color={INK3} style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%", padding: "14px 18px 14px 50px",
                  background: BG, border: `1px solid rgba(174,36,38,0.2)`,
                  borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontSize: 15,
                  color: INK, outline: "none", transition: "border-color 0.3s, box-shadow 0.3s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => { e.target.style.borderColor = R; e.target.style.boxShadow = `0 0 0 3px rgba(174,36,38,0.1)`; }}
                onBlur={(e) => { e.target.style.borderColor = "rgba(174,36,38,0.2)"; e.target.style.boxShadow = "none"; }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} style={{ position: "absolute", right: 18, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: INK3, fontSize: 18, lineHeight: 1 }}>×</button>
              )}
            </div>

            {/* Category filter tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {CATEGORIES.map((cat) => {
                const count = cat === "All" ? FAQS.length : FAQS.filter((f) => f.category === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button key={cat} onClick={() => { setActiveCategory(cat); setOpenId(null); }} style={{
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

        {/* Results info */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 10 }}>
          <span style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
            Showing <strong style={{ color: INK }}>{filtered.length}</strong> of {FAQS.length} questions
            {searchQuery && <span style={{ color: R }}> · "{searchQuery}"</span>}
          </span>
          {(searchQuery || activeCategory !== "All") && (
            <button onClick={() => { setSearchQuery(""); setActiveCategory("All"); }} style={{ background: "none", border: `1px solid ${BORDER}`, color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, padding: "5px 14px", borderRadius: 20, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = R; e.currentTarget.style.color = R; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = INK3; }}
            >
              × Clear All
            </button>
          )}
        </div>

        {/* Accordion list */}
        <div>
          {filtered.length > 0 ? (
            filtered.map((faq, i) => (
              <AccordionItem
                key={faq.id}
                faq={faq}
                index={i}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))
          ) : (
            <Reveal>
              <div style={{ textAlign: "center", padding: "72px 0" }}>
                <HelpCircle size={52} color={INK3} style={{ opacity: 0.3, marginBottom: 20 }} />
                <h3 style={{ color: INK3, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, margin: "0 0 12px" }}>No results found</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
                  Try a different search term or category.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── 4. QUICK ANSWERS STRIP ───────────────────────────────────────────────────
function QuickAnswers() {
  const quick = [
    { q: "RERA Approved?",    a: "Yes",        Icon: BadgeCheck },
    { q: "Distance to NH-48?",a: "2 km",       Icon: Route },
    { q: "Bank Loans?",       a: "Available",  Icon: Landmark },
    { q: "Configurations?",   a: "1 & 2 BHK",  Icon: Building2 },
    { q: "Ready to Move?",    a: "Yes",         Icon: Home },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(5,1fr)" }} className="qa-strip">
        {quick.map((q, i) => (
          <div key={q.q} style={{ padding: "26px 20px", textAlign: "center", borderRight: i < quick.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.16)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
              <q.Icon size={20} color={R} strokeWidth={1.8} />
            </div>
            <div style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 5 }}>{q.q}</div>
            <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700 }}>{q.a}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:640px){.qa-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── 5. STILL HAVE QUESTIONS ──────────────────────────────────────────────────
function StillHaveQuestions() {
  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>We're Here to Help</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Still Have a <span style={{ color: R }}>Question?</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
              Our team is available to answer any questions you have about Wonder Kutumb — no question is too big or small.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="contact-ways-grid">
          {[
            {
              Icon: Phone,
              title: "Call Us",
              desc: "Speak directly with our sales team for instant answers about pricing, availability, and payment plans.",
              action: "Call Now",
              href: "tel:+919928054022",
              color: "#16a34a",
            },
            {
              Icon: MessageCircle,
              title: "WhatsApp",
              desc: "Chat with us on WhatsApp for quick, convenient answers — any time that suits you.",
              action: "Message Us",
              href: "https://wa.me/919928054022",
              color: "#16a34a",
              primary: true,
            },
            {
              Icon: Mail,
              title: "Email Us",
              desc: "Send us a detailed query and we'll respond with all the information you need within 24 hours.",
              action: "Send Email",
              href: "mailto:saagarbuildestate@gmail.com",
              color: R,
            },
          ].map(({ Icon, title, desc, action, href, primary }, i) => (
            <Reveal key={title} delay={i * 0.09}>
              <div style={{
                background: primary ? INK : BG,
                borderRadius: 22, padding: "40px 32px",
                border: primary ? "none" : `1px solid rgba(174,36,38,0.1)`,
                boxShadow: primary ? "0 24px 64px rgba(0,0,0,0.2)" : "0 4px 20px rgba(0,0,0,0.05)",
                textAlign: "center",
                transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
                position: "relative", overflow: "hidden",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = primary ? "0 32px 80px rgba(0,0,0,0.28)" : `0 20px 52px rgba(174,36,38,0.12)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = primary ? "0 24px 64px rgba(0,0,0,0.2)" : "0 4px 20px rgba(0,0,0,0.05)"; }}
              >
                {primary && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: R }} />}
                <div style={{ width: 64, height: 64, borderRadius: 18, background: primary ? "rgba(174,36,38,0.2)" : `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 22px" }}>
                  <Icon size={30} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: primary ? "#fff" : INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700, margin: "0 0 14px" }}>{title}</h3>
                <p style={{ color: primary ? "rgba(255,255,255,0.5)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: "0 0 28px" }}>{desc}</p>
                <a href={href} style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: primary ? R : "transparent",
                  color: primary ? "#fff" : R,
                  textDecoration: "none",
                  padding: primary ? "12px 28px" : "11px 28px",
                  borderRadius: 50,
                  border: primary ? "none" : `1.5px solid ${R}`,
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13,
                  letterSpacing: "0.06em", textTransform: "uppercase",
                  transition: "all 0.3s",
                  boxShadow: primary ? `0 6px 20px rgba(174,36,38,0.4)` : "none",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = primary ? R_DARK : R; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.04)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = primary ? R : "transparent"; e.currentTarget.style.color = primary ? "#fff" : R; e.currentTarget.style.transform = "none"; }}
                >
                  <ArrowRight size={14} /> {action}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-ways-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 6. CTA ───────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ background: R, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "130%", height: "130%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Ready to Find Your Dream Home?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Visit Wonder Kutumb in person and see the project, the location, and the community that hundreds of families now call home.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="fq-footer-grid">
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
      <style>{`@media(max-width:768px){.fq-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "fqFloatPulse 3s ease-in-out infinite",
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
  @keyframes fqFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder{color:#aaa}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function FAQsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <QuickAnswers />
        <FAQSection />
        <StillHaveQuestions />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}