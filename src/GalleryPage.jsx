import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight, Home, Phone, ArrowRight, X, ZoomIn,
  ChevronLeft, ChevronRight as ChevronRightIcon, Images,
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

// ─── GALLERY CATEGORIES & IMAGES ─────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Exterior Elevation",
  "1 BHK Interior",
  "2 BHK Interior",
  "Amenities",
  "Master Plan",
  "Construction Updates",
];

const GALLERY = [
  // ── Exterior Elevation ──
  {
    cat: "Exterior Elevation",
    src: "https://kevnitserver.com/projects/wonder-kutumb/heroslider1.jpg.jpeg",
    alt: "Wonder Kutumb exterior elevation front view Neemrana",
    label: "Front Elevation",
  },
  {
    cat: "Exterior Elevation",
    src: "https://kevnitserver.com/projects/wonder-kutumb/heroslider2.jpg.jpeg",
    alt: "Wonder Kutumb residential tower exterior Neemrana",
    label: "Tower View",
  },
  {
    cat: "Exterior Elevation",
    src: "https://kevnitserver.com/projects/wonder-kutumb/heroslider3.jpg.jpeg",
    alt: "Wonder Kutumb gated community entrance Neemrana",
    label: "Community Entrance",
  },
  {
    cat: "Exterior Elevation",
    src: "https://kevnitserver.com/projects/wonder-kutumb/wonder-kutumb-park-view.png",
    alt: "Wonder Kutumb park view exterior landscaping Neemrana",
    label: "Park & Exterior",
  },

  // ── 1 BHK Interior ──
  { cat: "1 BHK Interior", src: "/1bhk1.jpeg", alt: "Wonder Kutumb 1 BHK interior Neemrana", label: "1 BHK Interior" },
  { cat: "1 BHK Interior", src: "/1bhk2.jpeg", alt: "Wonder Kutumb 1 BHK living room Neemrana", label: "1 BHK Interior" },
  { cat: "1 BHK Interior", src: "/1bhk3.jpeg", alt: "Wonder Kutumb 1 BHK bedroom Neemrana", label: "1 BHK Interior" },

  // ── 2 BHK Interior ──
  { cat: "2 BHK Interior", src: "/2bhk1.jpeg", alt: "Wonder Kutumb 2 BHK interior Neemrana", label: "2 BHK Interior" },
  { cat: "2 BHK Interior", src: "/2bhk2.jpeg", alt: "Wonder Kutumb 2 BHK living room Neemrana", label: "2 BHK Interior" },
  { cat: "2 BHK Interior", src: "/2bhk3.jpeg", alt: "Wonder Kutumb 2 BHK bedroom Neemrana", label: "2 BHK Interior" },

  // ── Amenities ──
  {
    cat: "Amenities",
    src: "https://images.unsplash.com/photo-1575783970733-1aaedde1db74?w=800&q=85",
    alt: "Kids play area Wonder Kutumb Neemrana residential project",
    label: "Open Kids Play Area",
  },
  {
    cat: "Amenities",
    src: "/jogging%20track.png",
    alt: "Jogging track Wonder Kutumb community Neemrana",
    label: "Jogging Track",
  },
  {
    cat: "Amenities",
    src: "/security-guard.jpg",
    alt: "24x7 security CCTV Wonder Kutumb Neemrana",
    label: "Security & CCTV",
  },

  // ── Master Plan ──
  {
    cat: "Master Plan",
    src: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout.png",
    alt: "Wonder Kutumb master site plan layout Neemrana",
    label: "Master Site Plan",
  },
  {
    cat: "Master Plan",
    src: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-2bhk.png",
    alt: "2 BHK floor plan layout Wonder Kutumb Neemrana",
    label: "2 BHK Floor Plan",
  },
  {
    cat: "Master Plan",
    src: "https://kevnitserver.com/projects/wonder-kutumb/wonderkutumb-project-layout-1bhk.png",
    alt: "1 BHK floor plan layout Wonder Kutumb Neemrana Rajasthan",
    label: "1 BHK Floor Plan",
  },

  // ── Construction Updates ──
  {
    cat: "Construction Updates",
    src: "/foundation.jpeg",
    alt: "Wonder Kutumb construction progress site update Neemrana 2024",
    label: "Structure Progress",
  },
  {
    cat: "Construction Updates",
    src: "/column-work.jpeg",
    alt: "Column work Wonder Kutumb residential project Neemrana",
    label: "Column Work",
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

function useInView(threshold = 0.08) {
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
    up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)",
  };
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "none" : (transforms[direction] || transforms.up),
      transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}s`,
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
        <ul style={{ display: "flex", listStyle: "none", gap: "0.05rem", margin: 0, padding: 0, flexWrap: "wrap" }} className="gp-desktop-nav">
          {NAV_LINKS.map((l) => <li key={l.label}><NavItem link={l} solid={solid} /></li>)}
        </ul>
        <a href="/contact" className="gp-nav-cta" style={{ background: R, color: "#fff", textDecoration: "none", padding: "9px 22px", borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", transition: "all 0.3s", boxShadow: `0 4px 16px rgba(174,36,38,0.3)` }}
          onMouseEnter={(e) => { e.currentTarget.style.background = R_DARK; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = R; e.currentTarget.style.transform = "none"; }}
        >Book Visit<span style={{ display: "block", fontSize: 8, fontWeight: 400, marginTop: 2, letterSpacing: "0.05em", opacity: 0.9 }}>RERA: RAJ/P/2017/224</span></a>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: solid ? INK : "#fff", fontSize: 26, cursor: "pointer" }} className="gp-hamburger">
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
      <style>{`@media(max-width:960px){.gp-desktop-nav{display:none!important}.gp-nav-cta{display:none!important}.gp-hamburger{display:block!important}}`}</style>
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
        backgroundImage: `url(https://kevnitserver.com/projects/wonder-kutumb/heroslider3.jpg.jpeg)`,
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
          <span style={{ color: R }}>Gallery</span>
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 2rem 0" }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(40px)", transition: "all 0.95s cubic-bezier(.22,1,.36,1) 0.35s" }}>
            <h1 style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(32px,6vw,70px)", fontWeight: 700, lineHeight: 1.1, margin: "0 0 22px", textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>
              Explore{" "}
              <span style={{ color: R }}>Wonder Kutumb</span>
              <br />Gallery
            </h1>
          </div>
          <div style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(32px)", transition: "all 0.9s cubic-bezier(.22,1,.36,1) 0.5s" }}>
            <p style={{ color: "rgba(255,255,255,0.72)", fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.8vw,17px)", lineHeight: 1.85, maxWidth: 560, margin: "0 auto" }}>
              Take a visual walkthrough of our premium apartments, amenities, and the community — all in one place.
            </p>
          </div>
          {/* Image count badge */}
          <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.9s ease 0.65s", display: "flex", justifyContent: "center", gap: 20, marginTop: 32, flexWrap: "wrap" }}>
            {CATEGORIES.slice(1).map((cat) => {
              const count = GALLERY.filter((g) => g.cat === cat).length;
              return (
                <div key={cat} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 30, padding: "6px 16px", display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700 }}>{count}</span>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.04em" }}>{cat}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. LIGHTBOX ─────────────────────────────────────────────────────────────
function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const img = images[index];
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.95)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "2rem",
        animation: "lbFadeIn 0.25s ease",
      }}
    >
      {/* Close */}
      <button onClick={onClose} style={{ position: "absolute", top: 20, right: 24, background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
        onMouseEnter={(e) => e.currentTarget.style.background = R}
        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
      >
        <X size={20} color="#fff" />
      </button>

      {/* Counter */}
      <div style={{ position: "absolute", top: 28, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>
        {index + 1} / {images.length}
      </div>

      {/* Prev */}
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} style={{ position: "absolute", left: 20, background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
        onMouseEnter={(e) => e.currentTarget.style.background = R}
        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
      >
        <ChevronLeft size={24} color="#fff" />
      </button>

      {/* Image */}
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: "90vw", maxHeight: "85vh", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <img
          src={img.src}
          alt={img.alt}
          style={{ maxWidth: "100%", maxHeight: "75vh", objectFit: "contain", borderRadius: 12, boxShadow: "0 32px 80px rgba(0,0,0,0.8)", display: "block" }}
        />
        <div style={{ textAlign: "center" }}>
          <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{img.label}</div>
          <div style={{ color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}>{img.cat}</div>
        </div>
      </div>

      {/* Next */}
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} style={{ position: "absolute", right: 20, background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
        onMouseEnter={(e) => e.currentTarget.style.background = R}
        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
      >
        <ChevronRightIcon size={24} color="#fff" />
      </button>
    </div>
  );
}

// ─── 3. MAIN GALLERY GRID ─────────────────────────────────────────────────────
function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const filtered = activeCategory === "All"
    ? GALLERY
    : GALLERY.filter((g) => g.cat === activeCategory);

  const openLightbox = (i) => { setLightboxIndex(i); document.body.style.overflow = "hidden"; };
  const closeLightbox = () => { setLightboxIndex(null); document.body.style.overflow = ""; };
  const prevImg = () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const nextImg = () => setLightboxIndex((i) => (i + 1) % filtered.length);

  return (
    <section style={{ background: BG, padding: "80px 2rem 100px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>

        {/* Category filter tabs */}
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionLabel>Browse by Category</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 700, margin: "0 0 40px" }}>
              Gallery <span style={{ color: R }}>Categories</span>
            </h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {CATEGORIES.map((cat) => {
                const count = cat === "All" ? GALLERY.length : GALLERY.filter((g) => g.cat === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                    background: isActive ? R : BG2,
                    border: isActive ? "none" : `1px solid rgba(174,36,38,0.15)`,
                    color: isActive ? "#fff" : INK2,
                    padding: "10px 22px", borderRadius: 50,
                    fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600,
                    cursor: "pointer", transition: "all 0.3s cubic-bezier(.22,1,.36,1)",
                    letterSpacing: "0.04em",
                    boxShadow: isActive ? `0 6px 20px rgba(174,36,38,0.35)` : "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex", alignItems: "center", gap: 7,
                  }}>
                    {cat}
                    <span style={{
                      background: isActive ? "rgba(255,255,255,0.25)" : `rgba(174,36,38,0.1)`,
                      color: isActive ? "#fff" : R,
                      fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 700,
                      padding: "1px 7px", borderRadius: 20, minWidth: 22, textAlign: "center",
                    }}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Results count */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Images size={18} color={R} strokeWidth={1.8} />
            <span style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
              Showing <strong style={{ color: INK }}>{filtered.length}</strong> images
              {activeCategory !== "All" && <span style={{ color: R }}> · {activeCategory}</span>}
            </span>
          </div>
          {activeCategory !== "All" && (
            <button onClick={() => setActiveCategory("All")} style={{ background: "none", border: `1px solid ${BORDER}`, color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 12, padding: "6px 14px", borderRadius: 20, cursor: "pointer", transition: "all 0.2s", letterSpacing: "0.04em" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = R; e.currentTarget.style.color = R; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = INK3; }}
            >
              × Clear Filter
            </button>
          )}
        </div>

        {/* Masonry-style grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20,
        }}>
          {filtered.map((item, i) => (
            <Reveal key={`${item.cat}-${item.label}-${i}`} delay={(i % 6) * 0.06}>
              <div
                onClick={() => openLightbox(i)}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  borderRadius: 16, overflow: "hidden",
                  position: "relative",
                  aspectRatio: item.cat === "Master Plan" ? "4/3" : "4/3",
                  cursor: "pointer",
                  boxShadow: hoveredIndex === i
                    ? "0 24px 60px rgba(0,0,0,0.18)"
                    : "0 4px 20px rgba(0,0,0,0.08)",
                  transition: "box-shadow 0.4s cubic-bezier(.22,1,.36,1), transform 0.4s cubic-bezier(.22,1,.36,1)",
                  transform: hoveredIndex === i ? "translateY(-6px)" : "none",
                  border: `1px solid rgba(174,36,38,${hoveredIndex === i ? "0.3" : "0.08"})`,
                }}
              >
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: item.cat === "Master Plan" ? "contain" : "cover",
                    background: item.cat === "Master Plan" ? "#fff" : "transparent",
                    display: "block",
                    transform: hoveredIndex === i ? "scale(1.07)" : "scale(1)",
                    transition: "transform 0.7s cubic-bezier(.22,1,.36,1)",
                  }}
                />

                {/* Gradient overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.06) 55%, transparent 100%)",
                  opacity: hoveredIndex === i ? 1 : 0.7,
                  transition: "opacity 0.4s",
                }} />

                {/* Red top bar */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />

                {/* Category pill */}
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)",
                  borderRadius: 20, padding: "4px 12px",
                  color: R, fontFamily: "'DM Sans',sans-serif", fontSize: 10,
                  fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                }}>
                  {item.cat}
                </div>

                {/* Zoom icon — appears on hover */}
                <div style={{
                  position: "absolute", top: 14, right: 14,
                  width: 36, height: 36, borderRadius: "50%",
                  background: R,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: hoveredIndex === i ? 1 : 0,
                  transform: hoveredIndex === i ? "scale(1)" : "scale(0.7)",
                  transition: "all 0.3s cubic-bezier(.22,1,.36,1)",
                  boxShadow: `0 4px 14px rgba(174,36,38,0.5)`,
                }}>
                  <ZoomIn size={16} color="#fff" strokeWidth={2} />
                </div>

                {/* Label */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "16px 18px",
                  transform: hoveredIndex === i ? "translateY(0)" : "translateY(4px)",
                  transition: "transform 0.4s cubic-bezier(.22,1,.36,1)",
                }}>
                  <span style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 600, display: "block", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>{item.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <Images size={48} color={INK3} style={{ marginBottom: 16 }} />
            <p style={{ color: INK3, fontFamily: "'DM Sans',sans-serif", fontSize: 16 }}>No images in this category yet.</p>
          </div>
        )}

      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImg}
          onNext={nextImg}
        />
      )}
    </section>
  );
}

// ─── 4. CATEGORY SHOWCASE ─────────────────────────────────────────────────────
function CategoryShowcase() {
  const cats = CATEGORIES.slice(1);
  return (
    <section style={{ background: BG2, padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>Quick Browse</SectionLabel>
            <h2 style={{ color: INK, fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 700, margin: 0 }}>
              Browse by <span style={{ color: R }}>Category</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 18 }}>
          {cats.map((cat, i) => {
            const items = GALLERY.filter((g) => g.cat === cat);
            const preview = items[0];
            return (
              <Reveal key={cat} delay={i * 0.07}>
                <div
                  style={{ borderRadius: 16, overflow: "hidden", position: "relative", aspectRatio: "3/2", cursor: "pointer", boxShadow: "0 6px 28px rgba(0,0,0,0.1)", transition: "all 0.4s cubic-bezier(.22,1,.36,1)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 56px rgba(174,36,38,0.2)`; e.currentTarget.querySelector(".cs-img").style.transform = "scale(1.08)"; e.currentTarget.querySelector(".cs-ov").style.opacity = "1"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(0,0,0,0.1)"; e.currentTarget.querySelector(".cs-img").style.transform = "scale(1)"; e.currentTarget.querySelector(".cs-ov").style.opacity = "0.75"; }}
                >
                  <img className="cs-img" src={preview?.src || ""} alt={cat}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(.22,1,.36,1)" }}
                  />
                  <div className="cs-ov" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)", opacity: 0.75, transition: "opacity 0.4s" }} />
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: R }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "14px 16px" }}>
                    <div style={{ color: "#fff", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{cat}</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'DM Sans',sans-serif", fontSize: 11 }}>{items.length} photos</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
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
            Like What You See?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans',sans-serif", fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Book a site visit and experience Wonder Kutumb in person — our team will give you a complete walkthrough of the project.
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
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 48 }} className="gp-footer-grid">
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
      <style>{`@media(max-width:768px){.gp-footer-grid{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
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
        position: "fixed", bottom: 32, right: 32, zIndex: 9998,
        display: "flex", alignItems: "center", gap: hovered ? 10 : 0,
        background: R, color: "#fff", textDecoration: "none",
        padding: "14px 20px", borderRadius: 50,
        fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13,
        letterSpacing: "0.05em", textTransform: "uppercase",
        boxShadow: hovered ? `0 0 0 4px rgba(174,36,38,0.15),0 16px 48px rgba(174,36,38,0.5)` : `0 8px 32px rgba(174,36,38,0.4)`,
        transform: hovered ? "scale(1.05) translateY(-2px)" : "scale(1)",
        transition: "all 0.35s cubic-bezier(.22,1,.36,1)",
        overflow: "hidden", maxWidth: hovered ? 240 : 52, whiteSpace: "nowrap",
        animation: "gpFloatPulse 3s ease-in-out infinite",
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
  @keyframes gpFloatPulse{0%,100%{box-shadow:0 8px 32px rgba(174,36,38,0.4)}50%{box-shadow:0 8px 52px rgba(174,36,38,0.65)}}
  @keyframes lbFadeIn{from{opacity:0}to{opacity:1}}
  ::selection{background:rgba(174,36,38,0.15)}
`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function GalleryPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <main>
        <Banner />
        <GalleryGrid />
        <CategoryShowcase />
        <CTASection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}