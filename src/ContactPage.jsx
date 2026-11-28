import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, Mail,
  MapPin, Clock, Navigation, BadgeCheck,
  Send, Building2, MessageCircle, CheckCircle2,
  Calendar, Users,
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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="ct-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="#enquiry" className="ct-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="ct-hamburger">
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
      <style>{`@media(max-width:960px){.ct-desktop-nav{display:none!important}.ct-nav-cta{display:none!important}.ct-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg)`,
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
          <span style={{ color: R }}>Contact Us</span>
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
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,5.5vw,66px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Contact Wonder Kutumb –<br />
              <span style={{ color: R }}>Book Your Site Visit</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 560, margin: "0 auto 32px" }}>
              We'd love to show you around. Fill in the form below or reach us directly — our team is ready to help you find your perfect home.
            </p>
            <a href="#enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "14px 36px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", boxShadow: `0 8px 28px rgba(174,36,38,0.55)`, transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
            >
              <Calendar size={16} /> Schedule a Site Visit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. CONTACT INFO STRIP ────────────────────────────────────────────────────
function ContactStrip() {
  const items = [
    { Icon: MapPin,  label: "Address",    val: "Neemrana, Raj. 301701",   href: "https://maps.app.goo.gl/BtX5gos5hotXwAmH9" },
    { Icon: Phone,   label: "Phone",      val: "+91 99280 54022",                    href: "tel:+919928054022" },
    { Icon: Mail,    label: "Email",      val: "saagarbuildestate@gmail.com",              href: "mailto:saagarbuildestate@gmail.com" },
    { Icon: Clock,   label: "Office Hours",val: "Mon–Sat, 9 AM – 7 PM",             href: null },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }} className="ct-strip">
        {items.map((s, i) => (
          <div key={s.label} style={{ padding: "24px 20px", borderRight: i < items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "background 0.3s", cursor: s.href ? "pointer" : "default" }}
            onClick={() => s.href && window.open(s.href, "_blank")}
            onMouseEnter={(e) => { if (s.href) e.currentTarget.style.background = "rgba(174,36,38,0.18)"; }}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `rgba(174,36,38,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <s.Icon size={17} color={R} strokeWidth={1.8} />
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>{s.label}</div>
                <div style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600 }}>{s.val}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:640px){.ct-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. MAIN CONTACT SECTION (Form + Info) ────────────────────────────────────
function MainContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", config: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const inputStyle = (field) => ({
    width: "100%", background: BG2,
    border: `1px solid ${focused === field ? R : "rgba(174,36,38,0.18)"}`,
    boxShadow: focused === field ? `0 0 0 3px rgba(174,36,38,0.09)` : "none",
    borderRadius: 12, padding: "14px 18px",
    color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 15,
    outline: "none", transition: "border-color 0.3s, box-shadow 0.3s",
    boxSizing: "border-box",
  });

  return (
    <section id="enquiry" style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Schedule a <span style={{ color: R }}>Site Visit</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
              Fill in the form and our team will reach you within 2 hours to confirm your visit time.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 72, alignItems: "start" }} className="ct-main-grid">

          {/* ── Left: Contact Info ─────────────────────────── */}
          <Reveal direction="left">
            <div>
              {/* Project image */}
              <div style={{ borderRadius: 22, overflow: "hidden", marginBottom: 36, boxShadow: "0 24px 64px rgba(0,0,0,0.12)", position: "relative" }}>
                <img src="https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png" alt="Wonder Kutumb"
                  style={{ width: "100%", height: 280, objectFit: "cover", display: "block", transition: "transform 0.7s ease" }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.04)"}
                  onMouseLeave={(e) => e.target.style.transform = "none"}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 55%)" }} />
                <div style={{ position: "absolute", bottom: 20, left: 20 }}>
                  <img src={LOGO} alt="Wonder Kutumb" style={{ height: 40, objectFit: "contain", filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.5))" }} onError={(e) => e.target.style.display = "none"} />
                </div>
              </div>

              {/* Contact details */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { Icon: MapPin, label: "Address",     val: "W8VW+9QC, Near Raath International School, Neemrana, Rajasthan – 301701", href: "https://maps.app.goo.gl/BtX5gos5hotXwAmH9" },
                  { Icon: Phone,  label: "Phone",        val: "+91 99280 54022",        href: "tel:+919928054022" },
                  { Icon: Mail,   label: "Email",        val: "saagarbuildestate@gmail.com",  href: "mailto:saagarbuildestate@gmail.com" },
                  { Icon: Clock,  label: "Office Hours", val: "Monday – Saturday, 9:00 AM to 7:00 PM", href: null },
                ].map((c) => (
                  <div key={c.label} style={{ display: "flex", gap: 16, alignItems: "flex-start", background: BG2, borderRadius: 16, padding: "18px 20px", border: `1px solid rgba(174,36,38,0.08)`, transition: "all 0.3s", cursor: c.href ? "pointer" : "default" }}
                    onClick={() => c.href && window.open(c.href, "_blank")}
                    onMouseEnter={(e) => { if (c.href) { e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.style.transform = "translateX(4px)"; } }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = `rgba(174,36,38,0.08)`; e.currentTarget.style.transform = "none"; }}
                  >
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: `rgba(174,36,38,0.08)`, border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <c.Icon size={19} color={R} strokeWidth={1.7} />
                    </div>
                    <div>
                      <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                      <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, lineHeight: 1.55 }}>{c.val}</div>
                    </div>
                    {c.href && <ArrowRight size={15} color={INK3} style={{ marginLeft: "auto", marginTop: 14, flexShrink: 0 }} />}
                  </div>
                ))}
              </div>

              {/* Quick action buttons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 24 }}>
                <a href="tel:+919928054022" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: R, color: "#fff", textDecoration: "none", padding: "13px 16px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.04em", textTransform: "uppercase", transition: "all 0.3s", boxShadow: `0 6px 20px rgba(174,36,38,0.35)` }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.03)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
                >
                  <Phone size={15} /> Call Now
                </a>
                <a href="https://maps.app.goo.gl/BtX5gos5hotXwAmH9" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "transparent", color: R, textDecoration: "none", padding: "12px 16px", borderRadius: 50, border: `1.5px solid ${R}`, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.04em", textTransform: "uppercase", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.03)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = R; e.currentTarget.style.transform = "none"; }}
                >
                  <Navigation size={15} /> Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* ── Right: Enquiry Form ──────────────────────────── */}
          <Reveal direction="right" delay={0.1}>
            {submitted ? (
              <div style={{ background: BG2, borderRadius: 24, padding: "72px 48px", textAlign: "center", border: `1px solid ${BORDER}`, boxShadow: "0 8px 40px rgba(0,0,0,0.06)" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: `rgba(174,36,38,0.1)`, margin: "0 auto 28px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle2 size={40} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 30, fontWeight: 700, margin: "0 0 14px" }}>Thank You!</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                  Your site visit request has been received. Our team will call you within <strong style={{ color: INK }}>2 hours</strong> to confirm the schedule.
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <button onClick={() => setSubmitted(false)} style={{ background: BG, border: `1px solid ${BORDER}`, color: INK2, padding: "10px 24px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.3s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = R; e.currentTarget.style.color = R; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = INK2; }}
                  >Submit Another</button>
                  
                </div>
              </div>
            ) : (
              <div style={{ background: BG, borderRadius: 24, padding: "48px 44px", border: `1px solid ${BORDER}`, boxShadow: "0 12px 56px rgba(0,0,0,0.08)" }}>
                {/* Form header */}
                <div style={{ marginBottom: 36 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `rgba(174,36,38,0.09)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Calendar size={20} color={R} strokeWidth={1.8} />
                    </div>
                    <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 24, fontWeight: 700, margin: 0 }}>Enquiry Form</h3>
                  </div>
                  <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, margin: 0, paddingLeft: 54 }}>All fields are required unless marked optional.</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {/* Name */}
                  <div>
                    <label style={{ display: "block", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Full Name *</label>
                    <input type="text" required placeholder="e.g. Rajesh Sharma"
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle("name")}
                      onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                    />
                  </div>

                  {/* Phone + Email row */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="form-two-col">
                    <div>
                      <label style={{ display: "block", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Phone Number *</label>
                      <input type="tel" required placeholder="+91 99280 54022"
                        value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={inputStyle("phone")}
                        onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Email Address *</label>
                      <input type="email" required placeholder="you@email.com"
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={inputStyle("email")}
                        onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      />
                    </div>
                  </div>

                  {/* Configuration selector */}
                  <div>
                    <label style={{ display: "block", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Interested In *</label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                      {["1 BHK", "2 BHK", "Both"].map((opt) => (
                        <button key={opt} type="button" onClick={() => setForm({ ...form, config: opt })} style={{
                          padding: "12px 10px", borderRadius: 12,
                          background: form.config === opt ? R : BG2,
                          border: form.config === opt ? "none" : `1px solid rgba(174,36,38,0.18)`,
                          color: form.config === opt ? "#fff" : INK2,
                          fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600,
                          cursor: "pointer", transition: "all 0.25s",
                          boxShadow: form.config === opt ? `0 6px 18px rgba(174,36,38,0.35)` : "none",
                          display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                        }}>
                          <Building2 size={15} strokeWidth={1.8} />
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ display: "block", color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                      Message <span style={{ color: INK3, fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(Optional)</span>
                    </label>
                    <textarea placeholder="Any specific questions, preferred visit date, or requirements..." rows={4}
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ ...inputStyle("message"), resize: "vertical" }}
                      onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                    />
                  </div>

                  {/* Trust note */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: `rgba(174,36,38,0.04)`, borderRadius: 10, padding: "12px 16px", border: `1px solid rgba(174,36,38,0.1)` }}>
                    <BadgeCheck size={16} color={R} strokeWidth={2} style={{ flexShrink: 0 }} />
                    <span style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, lineHeight: 1.5 }}>Your information is safe with us. No spam, no unsolicited calls.</span>
                  </div>

                  {/* Submit */}
                  <button onClick={() => { if (form.name && form.phone && form.email && form.config) setSubmitted(true); }} style={{
                    background: R, color: "#fff", border: "none",
                    padding: "17px 32px", borderRadius: 50,
                    fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 15,
                    letterSpacing: "0.06em", textTransform: "uppercase",
                    cursor: "pointer", transition: "all 0.3s",
                    boxShadow: `0 10px 28px rgba(174,36,38,0.4)`,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                    width: "100%",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 16px 40px rgba(174,36,38,0.5)`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 10px 28px rgba(174,36,38,0.4)`; }}
                  >
                    <Send size={17} /> Schedule a Site Visit Today
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){.ct-main-grid{grid-template-columns:1fr!important;gap:48px!important}}
        @media(max-width:480px){.form-two-col{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}

// ─── 4. MAP SECTION ───────────────────────────────────────────────────────────
function MapSection() {
  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Find Us</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Our <span style={{ color: R }}>Location</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              Wonder Kutumb is located in Neemrana — just 2 km from the Delhi–Jaipur Highway (NH-48).
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 32, alignItems: "start" }} className="map-layout">
          {/* Location cards */}
          <Reveal direction="left">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { Icon: MapPin,      label: "Project Address",    val: "Near Raath International School, NH-48, Neemrana" },
                { Icon: Navigation, label: "Nearest Highway",     val: "NH-48 (Delhi–Jaipur) — 2 km" },
                { Icon: Building2,  label: "Nearest Landmark",    val: "Raath International School" },
                { Icon: Clock,      label: "Site Visit Hours",    val: "9 AM – 7 PM, Mon – Sat" },
              ].map((item) => (
                <div key={item.label} style={{ background: BG, borderRadius: 16, padding: "18px 20px", border: `1px solid rgba(174,36,38,0.1)`, display: "flex", alignItems: "flex-start", gap: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.style.transform = "translateX(5px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <item.Icon size={17} color={R} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{item.label}</div>
                    <div style={{ color: INK, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, lineHeight: 1.5 }}>{item.val}</div>
                  </div>
                </div>
              ))}

              <a href="https://maps.app.goo.gl/BtX5gos5hotXwAmH9" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: R, color: "#fff", textDecoration: "none", padding: "14px 24px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s", boxShadow: `0 8px 24px rgba(174,36,38,0.35)`, marginTop: 4 }}
                onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.03)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
              >
                <Navigation size={15} /> Open in Google Maps
              </a>
            </div>
          </Reveal>

          {/* Embedded map */}
          <Reveal direction="right" delay={0.1}>
            <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.12)", border: `1px solid ${BORDER}` }}>
              <iframe
                title="Wonder Kutumb Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14029!2d76.4081!3d27.9975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d53595857fd19%3A0x1ef2b4ce1c85d9dd!2sWonder+Kutumb!5e0!3m2!1sen!2sin!4v1700000000001"
                width="100%"
                height="460"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.map-layout{grid-template-columns:1fr!important;gap:32px!important}}`}</style>
    </section>
  );
}

// ─── 5. WHY VISIT US ──────────────────────────────────────────────────────────
function WhyVisitSection() {
  const reasons = [
    { Icon: Building2,    title: "See It Live",          desc: "Walk through the actual construction site and see the quality of materials and workmanship firsthand." },
    { Icon: Users,        title: "Meet the Team",         desc: "Our friendly sales team will answer every question and walk you through pricing, plans, and availability." },
    { Icon: MessageCircle,title: "No Pressure",          desc: "We believe in letting the project speak for itself. Our visits are informative, not pushy." },
    { Icon: BadgeCheck,   title: "Verify RERA Docs",     desc: "Review all project documentation and RERA certificates during your visit for complete peace of mind." },
  ];

  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Why Come In Person</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Why Visit <span style={{ color: R }}>Wonder Kutumb?</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, alignItems: "stretch" }} className="wv-grid">
          {reasons.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="wv-card-reveal">
              <div style={{ background: BG, borderRadius: 18, padding: "36px 30px", border: `1px solid rgba(174,36,38,0.1)`, boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)", position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 52px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.3)`; e.currentTarget.querySelector(".wv-bar").style.width = "100%"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector(".wv-bar").style.width = "0%"; }}
              >
                <div className="wv-bar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, flexShrink: 0 }}>
                  <Icon size={26} color={R} strokeWidth={1.6} />
                </div>
                <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 700, margin: "0 0 12px" }}>{title}</h3>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, margin: 0, flex: 1 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <style>{`.wv-card-reveal{height:100%}@media(max-width:900px){.wv-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:480px){.wv-grid{grid-template-columns:1fr!important}}`}</style>
      </div>
    </section>
  );
}

// ─── 6. FINAL CTA ─────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ background: R, padding: "90px 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "130%", height: "130%", background: "radial-gradient(ellipse,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,4vw,48px)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
            Schedule a Site Visit Today
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Come see Wonder Kutumb in person. Our sales team is available Monday to Saturday, 9 AM – 7 PM to guide you.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: R, textDecoration: "none", padding: "15px 36px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            ><Calendar size={16} /> Book a Visit</a>
            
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="ct-footer-grid">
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
      <style>{`@media(max-width:768px){.ct-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "ctFloatPulse 3s ease-in-out infinite",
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
  @keyframes ctFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder,textarea::placeholder{color:#aaa}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <ContactStrip />
        <MainContactSection />
        <MapSection />
        <WhyVisitSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}