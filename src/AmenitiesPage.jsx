import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Dumbbell, Cctv, Flame,
  Zap, ChevronRight, Home, Phone, ArrowRight, Star,
  Droplets, Lock, Landmark, ArrowUpDown,
  Leaf, Activity, CloudRain, Trash2, Bike, Filter,
  PersonStanding, Armchair, MapPin, ShoppingCart,
  Compass, Smile, ShieldCheck, Building2, Briefcase,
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

// ─── AMENITY DATA ─────────────────────────────────────────────────────────────
const AMENITIES = [
  {
    Icon: Lock,
    title: "Gated Security",
    desc: "Single controlled entry point with boom barriers, intercom, visitor log, and trained security guards stationed round the clock.",
    img: "/security.jpeg",
  },
  {
    Icon: Cctv,
    title: "CCTV Cameras",
    desc: "High-definition CCTV cameras covering all common areas, entrances, corridors, and parking zones.",
    img: "https://images.unsplash.com/photo-1643123182527-3bd30840e7ed?w=700&q=80",
  },
  {
    Icon: Droplets,
    title: "24×7 Water Supply",
    desc: "Continuous, pressurised water supply to every unit round the clock, backed by dedicated overhead tanks.",
    img: "/Tap-water-.png",
  },
  {
    Icon: Zap,
    title: "Power Backup",
    desc: "Uninterrupted power backup for common areas, lifts, and essential services throughout the community.",
    img: "/OIP.webp",
  },
  {
    Icon: ArrowUpDown,
    title: "Lift Facility",
    desc: "Modern, energy-efficient high-speed elevators in every tower for smooth and comfortable vertical movement.",
    img: "https://images.unsplash.com/photo-1547630824-eed1be6a27b0?w=700&q=80",
  },
  {
    Icon: Leaf,
    title: "Garden",
    desc: "Beautifully landscaped green gardens within the community for relaxation, morning walks, and fresh air.",
    img: "/jogging%20track.png",
  },
  {
    Icon: Dumbbell,
    title: "Open Gym",
    desc: "Open-air fitness equipment for residents to enjoy a healthy workout surrounded by fresh air and greenery.",
    img: "/outdoor%20gym.png",
  },
  {
    Icon: PersonStanding,
    title: "Yoga",
    desc: "Dedicated yoga and meditation space within the community for residents to unwind and maintain mental wellness.",
    img: "/yoga.png",
  },
  {
    Icon: Armchair,
    title: "Senior Citizen Area",
    desc: "A thoughtfully designed seating and activity zone for senior residents to relax, socialise, and stay active.",
    img: "/senior%20citizen%20area.png",
  },
  {
    Icon: MapPin,
    title: "Project Surroundings",
    desc: "Strategically located with excellent connectivity to schools, hospitals, markets, and the NH-48 highway.",
    img: "/project%20surroundings.png",
  },
  {
    Icon: Landmark,
    title: "Temple",
    desc: "A peaceful in-community temple for daily prayers and spiritual well-being, easily accessible on foot.",
    img: "/temple.jpg",
  },
  {
    Icon: ShoppingCart,
    title: "Convenience Store",
    desc: "An on-site convenience store within the campus so residents can meet everyday needs without stepping out.",
    img: "/convinience%20store.png",
  },
  {
    Icon: Bike,
    title: "2-Wheeler Parking",
    desc: "Dedicated 2-wheeler parking for residents and visitors with clearly marked bays.",
    img: "/2wheeler_parking.webp",
  },
  {
    Icon: Activity,
    title: "Earthquake Resistance",
    desc: "All towers are built with RCC earthquake-resistant structure as per latest IS code standards for complete structural safety.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80",
  },
  {
    Icon: CloudRain,
    title: "Rainwater Harvesting",
    desc: "On-site rainwater harvesting system to conserve water, recharge groundwater, and promote sustainable living.",
    img: "/rainwater_harvesting.jpg",
  },
  {
    Icon: Flame,
    title: "Fire Fighting System",
    desc: "Comprehensive fire detection, alarm, and suppression systems professionally installed across all buildings.",
    img: "https://images.unsplash.com/photo-1595306394931-b35768661692?w=700&q=80",
  },
  {
    Icon: Trash2,
    title: "Garbage Collection",
    desc: "Organised daily garbage collection and waste segregation system to keep the community clean and hygienic.",
    img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=700&q=80",
  },
  {
    Icon: Filter,
    title: "Sewage Treatment Plant",
    desc: "In-campus STP for treated water recycling used in landscaping and flushing, ensuring eco-responsible living.",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700&q=80",
  },
  {
    Icon: Compass,
    title: "Designed According to Vaastu by experts",
    desc: "All apartments are designed and oriented as per Vastu Shastra principles for positive energy, well-being, and harmony.",
    img: "/vaastu.jpg",
  },
  {
    Icon: Smile,
    title: "Open Kids Play Area",
    desc: "A dedicated open-air play zone with safe, child-friendly equipment for children to play, explore, and grow.",
    img: "https://images.unsplash.com/photo-1575783970733-1aaedde1db74?w=700&q=80",
  },
  {
    Icon: ShieldCheck,
    title: "Security Guards",
    desc: "Trained security personnel stationed at entry points and common areas 24 hours a day, 7 days a week.",
    img: "/security-guard.jpg",
  },
  {
    Icon: Building2,
    title: "Common Facilities",
    desc: "Shared community spaces including lobbies, seating areas, and multi-purpose zones for residents to gather and unwind.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80",
  },
  {
    Icon: Briefcase,
    title: "Society Office",
    desc: "A dedicated on-site society management office for resident services, maintenance requests, and administrative support.",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&q=80",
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

// ─── REVEAL ───────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "", direction = "up", style: extraStyle = {} }) {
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
      ...extraStyle,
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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="am-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="am-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="am-hamburger">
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
      <style>{`@media(max-width:960px){.am-desktop-nav{display:none!important}.am-nav-cta{display:none!important}.am-hamburger{display:block!important}}`}</style>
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
          <span style={{ color: R }}>Amenities</span>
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
              Modern <span style={{ color: R }}>Amenities</span><br />
              at Wonder Kutumb
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 580, margin: "0 auto" }}>
              Everything your family needs for an enriched, safe, and comfortable lifestyle — all within your community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. AMENITY COUNT STRIP ───────────────────────────────────────────────────
function CountStrip() {
  const counts = [
    { num: "23+", label: "Total Amenities" },
    { num: "24/7", label: "Security Cover" },
    { num: "4",    label: "Towers" },
    { num: "100%", label: "RERA Approved" },
  ];
  return (
    <section style={{ background: INK }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }} className="count-strip">
        {counts.map((c, i) => (
          <div key={c.label} style={{ padding: "30px 24px", textAlign: "center", borderRight: i < counts.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(174,36,38,0.18)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ color: R, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 700, lineHeight: 1 }}>{c.num}</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, marginTop: 8, letterSpacing: "0.06em", textTransform: "uppercase" }}>{c.label}</div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:600px){.count-strip{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}

// ─── REUSABLE AMENITY CARD ────────────────────────────────────────────────────
function AmenityCard({ item, index, barClass }) {
  return (
    <Reveal delay={index * 0.07} style={{ height: "100%" }}>
      <div style={{ background: BG, borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: `1px solid rgba(174,36,38,0.1)`, transition: "all 0.4s cubic-bezier(.22,1,.36,1)", display: "flex", flexDirection: "column", height: "100%" }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = `0 24px 60px rgba(174,36,38,0.14)`; e.currentTarget.style.borderColor = `rgba(174,36,38,0.32)`; e.currentTarget.querySelector("." + barClass).style.width = "100%"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.07)"; e.currentTarget.style.borderColor = `rgba(174,36,38,0.1)`; e.currentTarget.querySelector("." + barClass).style.width = "0%"; }}
      >
        {/* Image */}
        <div style={{ height: 220, overflow: "hidden", position: "relative", flexShrink: 0 }}>
          <img src={item.img} alt={item.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }}
            onMouseEnter={(e) => e.target.style.transform = "scale(1.07)"}
            onMouseLeave={(e) => e.target.style.transform = "none"}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)" }} />
          {/* Icon badge over image */}
          <div style={{ position: "absolute", bottom: 14, left: 16, width: 42, height: 42, borderRadius: 11, background: R, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 14px rgba(174,36,38,0.5)` }}>
            <item.Icon size={20} color="#fff" strokeWidth={1.8} />
          </div>
        </div>
        {/* Text */}
        <div style={{ padding: "24px 24px 28px", flex: 1, position: "relative", minHeight: 110 }}>
          <div className={barClass} style={{ position: "absolute", top: 0, left: 0, height: 3, width: "0%", background: R, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
          <h3 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: 19, fontWeight: 600, margin: "0 0 10px" }}>{item.title}</h3>
          <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 13.5, lineHeight: 1.8, margin: 0 }}>{item.desc}</p>
        </div>
      </div>
    </Reveal>
  );
}

// ─── 3. ALL AMENITIES SECTION ─────────────────────────────────────────────────
function AllAmenitiesSection() {
  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>What We Offer</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: "0 0 18px" }}>
              All <span style={{ color: R }}>Amenities</span>
            </h2>
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 15, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
              Everything your family needs for an enriched, safe, and comfortable lifestyle — all within your community.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24, alignItems: "stretch" }}>
          {AMENITIES.map((item, i) => (
            <AmenityCard key={item.title} item={item} index={i} barClass={`am-bar-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 6. AMENITY QUICK-LIST ────────────────────────────────────────────────────
function AmenityQuickList() {
  return (
    <section style={{ background: INK, padding: "80px 2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <SectionLabel light>At a Glance</SectionLabel>
            <h2 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(24px,3.5vw,44px)", fontWeight: 700, margin: 0 }}>
              Complete <span style={{ color: R }}>Amenity List</span>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px 32px" }} className="quick-list-grid">
            {AMENITIES.map((item) => (
              <div key={item.title} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: "rgba(174,36,38,0.15)", border: "1px solid rgba(174,36,38,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.Icon size={15} color={R} strokeWidth={1.8} />
                </div>
                <span style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'DM Sans',sans-serif", fontSize: 13.5 }}>{item.title}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:768px){.quick-list-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:480px){.quick-list-grid{grid-template-columns:1fr!important}}`}</style>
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
            Experience It for Yourself
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Book a site visit and walk through Wonder Kutumb's amenities — see firsthand what makes this community truly exceptional.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="am-footer-grid">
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
      <style>{`@media(max-width:768px){.am-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        animation: "amFloatPulse 3s ease-in-out infinite",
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
  @keyframes amFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  ::selection{background:rgba(174,36,38,0.15)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function AmenitiesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <CountStrip />
        <AllAmenitiesSection />
        <AmenityQuickList />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}