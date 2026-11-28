import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, BadgeCheck,
  IndianRupee, CreditCard, Building2, Landmark,
  CalendarCheck, Percent, TrendingUp, ShieldCheck,
  CheckCircle2, Banknote, Clock, Star,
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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="pp-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="pp-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="pp-hamburger">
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
      <style>{`@media(max-width:960px){.pp-desktop-nav{display:none!important}.pp-nav-cta{display:none!important}.pp-hamburger{display:block!important}}`}</style>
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
          <span style={{ color: R }}>Pricing & Payment Plan</span>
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
              Affordable Flats in{" "}
              <span style={{ color: R }}>Neemrana</span>
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 580, margin: "0 auto" }}>
              Premium 1 & 2 BHK apartments at prices that make homeownership a reality — with flexible, transparent payment plans.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. PRICING CARDS ─────────────────────────────────────────────────────────
function PricingSection() {
  const [enquireOpen, setEnquireOpen] = useState(false);

  const plans = [
    {
      type: "1 BHK",
      tagline: "Perfect for Small & Medium Families",
      price: "₹10,50,000 Lakh",
      priceNote: "Starting Price",
      area: "350 sq. ft.",
      features: [
        "Spacious Living Room",
        "Kitchen",
        "1 Bedroom",
        "Bathroom",
        "Private Balcony",
        "Premium Finishes",
      ],
      highlight: false,
      badge: null,
    },
    {
      type: "2 BHK",
      tagline: "Ideal for Growing Families",
      price: "₹16,50,000 Lakh",
      priceNote: "Starting Price",
      area: "550 sq. ft.",
      features: [
        "Large Living & Dining",
        "Kitchen",
        "2 Bedrooms",
        "Bathroom",
        "Wide Balcony",
        "Premium+ Finishes",
      ],
      highlight: true,
      badge: "Most Popular",
    },
  ];

  return (
    <section id="pricing" style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Unit Pricing</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Transparent <span style={{ color: R }}>Pricing</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              No hidden charges. What you see is what you pay. Contact us for the exact current price and available inventory.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} className="pricing-grid">
          {plans.map((plan, i) => (
            <Reveal key={plan.type} delay={i * 0.1}>
              <div style={{
                background: plan.highlight ? INK : BG,
                borderRadius: 24,
                padding: "48px 40px",
                border: plan.highlight ? "none" : `1px solid rgba(174,36,38,0.12)`,
                boxShadow: plan.highlight
                  ? "0 32px 80px rgba(0,0,0,0.25)"
                  : "0 4px 24px rgba(0,0,0,0.06)",
                position: "relative", overflow: "hidden",
                transition: "transform 0.4s cubic-bezier(.22,1,.36,1), box-shadow 0.4s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = plan.highlight ? "0 40px 100px rgba(0,0,0,0.35)" : `0 24px 60px rgba(174,36,38,0.14)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = plan.highlight ? "0 32px 80px rgba(0,0,0,0.25)" : "0 4px 24px rgba(0,0,0,0.06)"; }}
              >
                {/* Decorative circle */}
                <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: plan.highlight ? `rgba(174,36,38,0.15)` : `rgba(174,36,38,0.04)`, pointerEvents: "none" }} />

                {/* Badge */}
                {plan.badge && (
                  <div style={{ position: "absolute", top: 22, right: 22, background: R, borderRadius: 20, padding: "5px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                    <Star size={11} color="#fff" fill="#fff" />
                    <span style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{plan.badge}</span>
                  </div>
                )}

                {/* Top bar */}
                <div style={{ height: 3, background: R, borderRadius: 2, marginBottom: 32, width: 48 }} />

                {/* Type */}
                <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 10 }}>{plan.type}</div>
                <h3 style={{ color: plan.highlight ? "#fff" : INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(18px,2vw,24px)", fontWeight: 700, margin: "0 0 6px", lineHeight: 1.2 }}>{plan.tagline}</h3>
                <div style={{ color: plan.highlight ? "rgba(255,255,255,0.45)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, marginBottom: 32 }}>{plan.area}</div>

                {/* Price */}
                <div style={{ background: plan.highlight ? "rgba(174,36,38,0.2)" : `rgba(174,36,38,0.06)`, borderRadius: 16, padding: "24px 24px", marginBottom: 32, border: `1px solid rgba(174,36,38,0.2)` }}>
                  <div style={{ color: plan.highlight ? "rgba(255,255,255,0.5)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>{plan.priceNote}</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
                    <span style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(36px,5vw,58px)", fontWeight: 700, lineHeight: 1 }}>{plan.price}</span>
                  </div>
                  <div style={{ color: plan.highlight ? "rgba(255,255,255,0.4)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, marginTop: 8 }}>* Contact us for exact current price</div>
                </div>

                {/* Features */}
                <div style={{ display: "flex", flexDirection: "column", gap: 13, marginBottom: 36 }}>
                  {plan.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <CheckCircle2 size={17} color={R} strokeWidth={2} style={{ flexShrink: 0 }} />
                      <span style={{ color: plan.highlight ? "rgba(255,255,255,0.75)" : INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button onClick={() => setEnquireOpen(true)} style={{
                  width: "100%", background: plan.highlight ? R : "transparent",
                  border: plan.highlight ? "none" : `1.5px solid ${R}`,
                  color: plan.highlight ? "#fff" : R,
                  padding: "14px 24px", borderRadius: 50,
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 14,
                  letterSpacing: "0.06em", textTransform: "uppercase",
                  cursor: "pointer", transition: "all 0.3s",
                  boxShadow: plan.highlight ? `0 8px 24px rgba(174,36,38,0.4)` : "none",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = plan.highlight ? R_DARK : R; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = plan.highlight ? R : "transparent"; e.currentTarget.style.color = plan.highlight ? "#fff" : R; e.currentTarget.style.transform = "none"; }}
                >
                  <Phone size={16} /> Get {plan.type} Price
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Price enquiry note */}
        <Reveal delay={0.15}>
          <div style={{ marginTop: 32, background: BG, borderRadius: 16, padding: "22px 28px", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <BadgeCheck size={22} color={R} strokeWidth={1.8} style={{ flexShrink: 0 }} />
            <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
              Prices are subject to change. Contact our sales team for the <strong style={{ color: INK }}>latest pricing, floor-wise rates, and available units</strong>. Bank loan assistance is available for all configurations.
            </p>
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:680px){.pricing-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ─── 3. PAYMENT PLAN ──────────────────────────────────────────────────────────
function PaymentPlanSection() {
  const steps = [
    {
      step: "01",
      Icon: Banknote,
      title: "Booking Amount",
      desc: "Reserve your unit with an initial booking amount of 10%, and your chosen flat is blocked immediately upon receipt.",
      tag: "Step 1",
    },
    {
      step: "02",
      Icon: CalendarCheck,
      title: "Construction Linked Plan",
      desc: "Pay in easy installments as the construction progresses — milestone-based payments tied to verified construction stages.",
      tag: "Step 2",
    },
    {
      step: "03",
      Icon: Landmark,
      title: "Bank Loan Assistance",
      desc: "Our dedicated finance team will help you secure a home loan from leading banks at the best available interest rates.",
      tag: "Step 3",
    },
    {
      step: "04",
      Icon: Building2,
      title: "Possession",
      desc: "On final payment and completion of documentation, receive the keys to your new home at Wonder Kutumb.",
      tag: "Step 4",
    },
  ];

  return (
    <section style={{ background: BG, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <SectionLabel>How to Pay</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Payment <span style={{ color: R }}>Plan</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
              A simple, transparent payment structure designed to make homeownership easy and stress-free.
            </p>
          </div>
        </Reveal>

        {/* Step timeline */}
        <div style={{ position: "relative" }}>
          {/* Connector line desktop */}
          <div className="pp-connector" style={{ position: "absolute", top: 40, left: "12.5%", right: "12.5%", height: 2, background: `rgba(174,36,38,0.12)`, zIndex: 0 }} />
          <div className="pp-connector" style={{ position: "absolute", top: 40, left: "12.5%", width: "75%", height: 2, background: `linear-gradient(90deg,${R},rgba(174,36,38,0.25))`, zIndex: 1 }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, position: "relative", zIndex: 2 }} className="pp-steps">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  {/* Step number circle */}
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: i === 0 ? R : BG2, border: i === 0 ? "none" : `2px solid rgba(174,36,38,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", boxShadow: i === 0 ? `0 0 0 6px rgba(174,36,38,0.15), 0 8px 24px rgba(174,36,38,0.35)` : "0 4px 16px rgba(0,0,0,0.06)", transition: "all 0.3s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.border = "none"; e.currentTarget.style.boxShadow = `0 0 0 6px rgba(174,36,38,0.15),0 8px 24px rgba(174,36,38,0.35)`; e.currentTarget.querySelector("svg").style.color = "#fff"; }}
                    onMouseLeave={(e) => { if (i !== 0) { e.currentTarget.style.background = BG2; e.currentTarget.style.border = `2px solid rgba(174,36,38,0.2)`; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"; } }}
                  >
                    <s.Icon size={30} color={i === 0 ? "#fff" : R} strokeWidth={1.6} />
                  </div>
                  <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>{s.tag}</div>
                  <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, margin: "0 0 12px", lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Payment features row */}
        <Reveal delay={0.15}>
          <div style={{ marginTop: 72, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 18 }}>
            {[
              { Icon: CreditCard,  label: "Easy Installments",    desc: "Spread payments across construction milestones" },
              { Icon: Percent,     label: "Low Booking Amount",   desc: "Book your flat with a minimal initial amount" },
              { Icon: Landmark,    label: "Bank Loans Available", desc: "Partnered with leading banks for quick approvals" },
              { Icon: ShieldCheck, label: "No Hidden Charges",    desc: "100% transparent pricing, no surprises" },
            ].map(({ Icon, label, desc }, i) => (
              <div key={label} style={{ background: BG2, borderRadius: 16, padding: "28px 24px", border: `1px solid rgba(174,36,38,0.08)`, textAlign: "center", transition: "all 0.35s cubic-bezier(.22,1,.36,1)" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 16px 48px rgba(174,36,38,0.1)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.25)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.08)`; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Icon size={24} color={R} strokeWidth={1.7} />
                </div>
                <h4 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>{label}</h4>
                <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12.5, lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:640px){.pp-steps{grid-template-columns:1fr 1fr!important}.pp-connector{display:none!important}}`}</style>
    </section>
  );
}

// ─── 4. NEEMRANA VS COMPARISON ────────────────────────────────────────────────
function ComparisonSection() {
  const cities = [
    { city: "Neemrana",  price: "₹10 – ₹16 Lakhs", label: "Wonder Kutumb",    highlight: true,  desc: "Premium gated community with modern amenities" },
    { city: "Bhiwadi",   price: "₹40 – ₹80 Lakhs", label: "Comparable Area",  highlight: false, desc: "Higher prices, similar industrial corridor" },
    { city: "Gurugram",  price: "₹80 – ₹2 Cr+",   label: "Metro Premium",    highlight: false, desc: "High cost, congested urban environment" },
  ];

  return (
    <section style={{ background: BG3, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Value Comparison</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 16px" }}>
              Why Neemrana is the<br /><span style={{ color: R }}>Smarter Investment</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 540, margin: "0 auto", lineHeight: 1.8 }}>
              Neemrana offers premium housing at a fraction of the cost compared to Gurugram and Bhiwadi — with excellent growth potential.
            </p>
          </div>
        </Reveal>

        {/* City comparison cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginBottom: 60 }} className="compare-grid">
          {cities.map((c, i) => (
            <Reveal key={c.city} delay={i * 0.09}>
              <div style={{
                background: c.highlight ? INK : BG,
                borderRadius: 22, padding: "40px 32px",
                border: c.highlight ? "none" : `1px solid rgba(174,36,38,0.1)`,
                boxShadow: c.highlight ? "0 24px 64px rgba(0,0,0,0.22)" : "0 4px 20px rgba(0,0,0,0.05)",
                position: "relative", overflow: "hidden",
                transition: "transform 0.4s cubic-bezier(.22,1,.36,1)",
                textAlign: "center",
              }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-6px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
              >
                {c.highlight && (
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: R }} />
                )}
                <div style={{ color: c.highlight ? "rgba(255,255,255,0.4)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{c.label}</div>
                <h3 style={{ color: c.highlight ? "#fff" : INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(24px,3vw,36px)", fontWeight: 700, margin: "0 0 8px" }}>{c.city}</h3>
                <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(16px,2vw,22px)", fontWeight: 700, margin: "0 0 16px" }}>{c.price}</div>
                <p style={{ color: c.highlight ? "rgba(255,255,255,0.5)" : INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.7, margin: "0 0 24px" }}>{c.desc}</p>
                {c.highlight && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: R, borderRadius: 20, padding: "6px 16px" }}>
                    <TrendingUp size={14} color="#fff" />
                    <span style={{ color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Best Value</span>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Key reasons */}
        <Reveal delay={0.1}>
          <div style={{ background: BG, borderRadius: 20, padding: "48px 40px", border: `1px solid ${BORDER}`, boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
            <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(20px,2.5vw,30px)", fontWeight: 700, margin: "0 0 32px", textAlign: "center" }}>
              Why Neemrana Property is a <span style={{ color: R }}>Great Investment</span>
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
              {[
                { Icon: TrendingUp,  text: "Rapid appreciation potential due to industrial growth and infrastructure development along NH-48." },
                { Icon: Building2,   text: "Proximity to Japan's largest industrial zone outside Japan — constant demand for residential housing." },
                { Icon: IndianRupee, text: "Property prices significantly lower than Gurugram and Bhiwadi, offering higher value per rupee." },
                { Icon: Clock,       text: "Early investor advantage — buy now before prices rise as Neemrana continues to develop." },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `rgba(174,36,38,0.08)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={20} color={R} strokeWidth={1.7} />
                  </div>
                  <p style={{ color: INK2, fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.75, margin: 0, paddingTop: 8 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:640px){.compare-grid{grid-template-columns:1fr!important}}`}</style>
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
            Ready to Book Your Home?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Don't wait — limited units available at Wonder Kutumb. Contact us today to lock in your price and payment plan.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="pp-footer-grid">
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
      <style>{`@media(max-width:768px){.pp-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "ppFloatPulse 3s ease-in-out infinite",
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
  @keyframes ppFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
  input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.3)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function PricingPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <PricingSection />
        <PaymentPlanSection />
        <ComparisonSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}