"use client";
import { useState, useRef, useEffect } from "react";
import {
  Box, Palette, Printer, Package, Globe, Gift,
  TrendingUp, ArrowRight, CheckCircle, Star,
  Phone, Mail, MapPin, ChevronRight,
  MessageSquare, Clock, Award, Truck, Image, Quote,
} from "lucide-react";

// ─── Design Tokens ────────────────────────────────────────────
const RED = "#E31E24";
const BG  = "#0A0A0A";
const S1  = "#141414";
const BD  = "rgba(255,255,255,0.07)";
const MT  = "rgba(255,255,255,0.52)";
const MTL = "rgba(255,255,255,0.75)";

// ─── Custom Hook: useInView ───────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

// ─── Global CSS ───────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@1,400;1,700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#0A0A0A;color:#fff;font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{text-decoration:none;color:inherit}
button{font-family:'Inter',sans-serif}

@keyframes bm-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes bm-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}

.bm-fade{opacity:0;transform:translateY(26px);transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1)}
.bm-fade.in{opacity:1;transform:none}
.bm-scl{opacity:0;transform:scale(.9);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
.bm-scl.in{opacity:1;transform:none}
.d1{transition-delay:.08s}.d2{transition-delay:.16s}.d3{transition-delay:.24s}
.d4{transition-delay:.32s}.d5{transition-delay:.40s}.d6{transition-delay:.48s}

.bm-bc{
  background:#141414;border:1px solid rgba(255,255,255,.07);
  border-radius:16px;overflow:hidden;position:relative;
  transition:transform .3s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s;
  cursor:pointer;
}
.bm-bc:hover{
  transform:translateY(-3px) scale(1.007);
  border-color:rgba(227,30,36,.3);
  box-shadow:0 18px 52px rgba(0,0,0,.65);
}
.bm-bc:hover .bm-img{transform:scale(1.07)!important}
.bm-bc:hover .bm-ibox{transform:scale(1.1)}

.bm-btn-r{
  background:#E31E24;color:#fff;border:none;cursor:pointer;
  padding:11px 24px;border-radius:7px;font-size:13.5px;font-weight:700;
  display:inline-flex;align-items:center;gap:7px;white-space:nowrap;
  transition:background .2s,transform .15s,box-shadow .2s;
}
.bm-btn-r:hover{background:#C01019;transform:translateY(-1px);box-shadow:0 10px 28px rgba(227,30,36,.38)}
.bm-btn-r.sm{font-size:12px;padding:8px 16px}

.bm-btn-g{
  background:rgba(255,255,255,.06);color:#fff;
  border:1px solid rgba(255,255,255,.13);cursor:pointer;
  padding:11px 24px;border-radius:7px;font-size:13.5px;font-weight:600;
  display:inline-flex;align-items:center;gap:7px;white-space:nowrap;
  transition:background .2s,border-color .2s,transform .15s;
}
.bm-btn-g:hover{background:rgba(227,30,36,.1);border-color:rgba(227,30,36,.32);transform:translateY(-1px)}
.bm-btn-g.sm{font-size:12px;padding:8px 16px}

.bm-pill{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(227,30,36,.11);border:1px solid rgba(227,30,36,.28);
  color:#E31E24;font-size:10.5px;font-weight:700;
  letter-spacing:1.9px;text-transform:uppercase;
  padding:5px 14px;border-radius:100px;
}
.bm-dot{width:5px;height:5px;border-radius:50%;background:#E31E24;animation:bm-pulse 2s infinite;flex-shrink:0}

.bm-ibox{
  width:40px;height:40px;border-radius:9px;
  background:rgba(227,30,36,.14);border:1px solid rgba(227,30,36,.26);
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;transition:transform .3s;
}
.bm-ibox.sm{width:34px;height:34px}
.bm-badge{
  position:absolute;top:14px;right:14px;z-index:3;
  background:#E31E24;color:#fff;font-size:9px;font-weight:800;
  letter-spacing:1.4px;text-transform:uppercase;padding:3px 9px;border-radius:5px;
}

/* Bento Grid */
.bm-bento{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
.bm-bento.r90 {grid-auto-rows:90px}
.bm-bento.r100{grid-auto-rows:100px}
.bm-bento.r110{grid-auto-rows:110px}
.bm-bento.r130{grid-auto-rows:130px}
.bm-bento.rauto{grid-auto-rows:auto}

.c3{grid-column:span 3}.c4{grid-column:span 4}.c5{grid-column:span 5}
.c7{grid-column:span 7}.c8{grid-column:span 8}.c12{grid-column:span 12}
.r2{grid-row:span 2}.r3{grid-row:span 3}.r4{grid-row:span 4}

.sec-div{height:1px;background:linear-gradient(90deg,transparent,rgba(227,30,36,.4),transparent)}

:focus-visible{outline:2px solid #E31E24;outline-offset:3px;border-radius:4px}

@media(prefers-reduced-motion:reduce){
  *{animation-duration:.01ms!important;transition-duration:.01ms!important}
}
@media(max-width:960px){
  .bm-bento{grid-template-columns:repeat(6,1fr)}
  .c3,.c4,.c5{grid-column:span 3}
  .c7,.c8,.c12{grid-column:span 6}
}
@media(max-width:560px){
  .bm-bento{grid-template-columns:repeat(2,1fr)}
  .c3,.c4,.c5,.c7,.c8,.c12{grid-column:span 2}
  .r3,.r4{grid-row:span 2}
}
`;

// ─── Shared UI Primitives ─────────────────────────────────────
function Pill({ children }) {
  return (
    <div className="bm-pill">
      <span className="bm-dot" />
      {children}
    </div>
  );
}

function SecDiv() {
  return <div className="sec-div" />;
}

function IconBox({ children, sm }) {
  return (
    <div className={`bm-ibox${sm ? " sm" : ""}`}>
      {children}
    </div>
  );
}

function BtnRed({ children, sm, onClick }) {
  return (
    <button className={`bm-btn-r${sm ? " sm" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}

function BtnGhost({ children, sm }) {
  return (
    <button className={`bm-btn-g${sm ? " sm" : ""}`}>
      {children}
    </button>
  );
}

function IcArrow() { return <ArrowRight size={13} />; }
function IcChev()  { return <ChevronRight size={13} />; }

// ─── SECTION 1: Hero ─────────────────────────────────────────
function Hero() {
  const [ref, vis] = useInView(0.05);
  return (
    <section
      ref={ref}
      aria-label="Services hero"
      style={{
        padding: "clamp(88px,12vh,140px) clamp(16px,4vw,72px) clamp(56px,7vh,88px)",
        background: `radial-gradient(ellipse 68% 52% at 65% 30%,rgba(227,30,36,.09) 0%,transparent 68%),${BG}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid texture */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(rgba(227,30,36,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(227,30,36,.04) 1px,transparent 1px)`,
        backgroundSize: "52px 52px",
      }} />
      {/* Floating decorations */}
      <div style={{ position:"absolute",top:"16%",right:"6%",width:54,height:54,border:"1.5px solid rgba(227,30,36,.22)",borderRadius:10,transform:"rotate(20deg)",animation:"bm-float 5.5s ease-in-out infinite" }} />
      <div style={{ position:"absolute",bottom:"20%",left:"4%",width:26,height:26,background:"rgba(227,30,36,.14)",borderRadius:"50%",animation:"bm-float 7s ease-in-out infinite" }} />

      <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 18 }}>
          <Pill>Our Services</Pill>
        </div>

        <h1
          className={`bm-fade d1${vis ? " in" : ""}`}
          style={{ fontSize:"clamp(32px,4.5vw,64px)",fontWeight:900,lineHeight:1.04,letterSpacing:-2,color:"#fff",maxWidth:800,marginBottom:18 }}
        >
          Creative Solutions That Make Brands{" "}
          <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:RED,filter:"drop-shadow(0 0 22px rgba(227,30,36,.45))" }}>
            Impossible
          </span>{" "}
          To Ignore
        </h1>

        <p
          className={`bm-fade d2${vis ? " in" : ""}`}
          style={{ fontSize:"clamp(14px,1.4vw,17px)",color:MT,lineHeight:1.76,maxWidth:500,marginBottom:36 }}
        >
          We combine design, printing, branding, signage, packaging and digital
          solutions to help businesses stand out and grow.
        </p>

        <div
          className={`bm-fade d3${vis ? " in" : ""}`}
          style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:52 }}
        >
          <BtnRed>Get Free Quote <IcArrow /></BtnRed>
          <BtnGhost>View Portfolio <IcChev /></BtnGhost>
        </div>

        <div
          className={`bm-fade d4${vis ? " in" : ""}`}
          style={{ display:"flex",gap:"clamp(20px,4vw,48px)",flexWrap:"wrap",paddingTop:36,borderTop:`1px solid ${BD}` }}
        >
          {[["100+","Projects Done"],["5+","Years Experience"],["48h","Avg Turnaround"],["98%","Happy Clients"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:900,color:RED,lineHeight:1 }}>{n}</div>
              <div style={{ fontSize:11.5,color:"rgba(255,255,255,.45)",marginTop:3,fontWeight:500 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 2: Services Bento ────────────────────────────────
const SVCS = [
  {
    Icon: Box, label: "3D Signage", cat: "3D Signage", gridClass: "c7 r4",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=82",
    items: ["Shop & Fascia Signs","Illuminated Channel Letters","Reception & Lobby Signs","Directional & Wayfinding"],
    tag: "Most Popular", desc: "Make your brand unmissable with premium illuminated and fabricated signage.", large: true,
  },
  {
    Icon: Globe, label: "Web Design & Dev", cat: "Web Design & Dev", gridClass: "c5 r4",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    items: ["Responsive Design","SEO Optimised","E-commerce Ready","Mobile First"],
    tag: "NEW", tagDark: true, desc: "Fast, modern sites built to convert visitors into customers.", large: true,
  },
  {
    Icon: Palette, label: "Brand Identity", cat: "Branding", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",
    desc: "Logo, guidelines, stationery & social media kits.",
  },
  {
    Icon: Printer, label: "Printing Services", cat: "Printing", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&q=80",
    desc: "Business cards, flyers, brochures, posters & more.",
  },
  {
    Icon: Package, label: "Packaging Solutions", cat: "Packaging", gridClass: "c4 r2",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&q=80",
    desc: "Paper bags, product packaging & custom labels.",
  },
  {
    Icon: Image, label: "Large Format Print", cat: "Large Format", gridClass: "c3 r2",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "Roll-ups, banners & vehicle branding.",
  },
  {
    Icon: Gift, label: "Promotional Merchandise", cat: "Merch", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80",
    desc: "Mugs, t-shirts, caps & corporate gifts.",
  },
  {
    Icon: TrendingUp, label: "Digital Marketing", cat: "Digital", gridClass: "c4 r2",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
    desc: "Social media design, ad creatives & campaign branding.",
  },
];

// Each card is its own component — useState is valid here
function SvcCard({ svc, delay, vis }) {
  const [hov, setHov] = useState(false);
  const isLg = svc.large;
  return (
    <div
      className={`bm-bc bm-scl d${delay}${vis ? " in" : ""} ${svc.gridClass}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      role="article"
      tabIndex={0}
    >
      {/* Background image */}
      <div
        className="bm-img"
        style={{
          position: "relative", inset: 0,
          backgroundImage: `url(${svc.img})`,
          backgroundSize: "cover", backgroundPosition: "center",
          transform: hov ? "scale(1.07)" : "scale(1)",
          transition: "transform .5s cubic-bezier(.22,1,.36,1)",
        }}
      />
      {/* Overlay */}
      <div style={{
        position: "relative", inset: 0,
        background: isLg
          ? "linear-gradient(90deg,rgba(10,10,10,.95) 0%,rgba(10,10,10,.65) 55%,rgba(10,10,10,.12) 100%)"
          : "linear-gradient(0deg,rgba(10,10,10,.96) 0%,rgba(10,10,10,.45) 48%,rgba(10,10,10,.1) 100%)",
      }} />
      {/* Tag */}
      {/* {svc.tag && (
        <div
          className="bm-badge"
          style={svc.tagDark ? { background: S1, color: RED, border: `1px solid rgba(227,30,36,.4)` } : {}}
        >
          {svc.tag}
        </div>
      )} */}
      {/* Content */}
      <div style={{ position:"relative",zIndex:1,padding:"clamp(16px,2vw,26px)",height:"100%",display:"flex",flexDirection:"column",justifyContent:"flex-end" }}>
        <IconBox><svc.Icon size={18} color={RED} strokeWidth={1.6} /></IconBox>
        <div style={{ height: 10 }} />
        <div style={{ fontSize:10,fontWeight:700,letterSpacing:"1.8px",textTransform:"uppercase",color:RED,marginBottom:5 }}>{svc.cat}</div>
        <div style={{ fontSize:isLg?"clamp(18px,2vw,26px)":16,fontWeight:800,color:"#fff",lineHeight:1.15,letterSpacing:-.4,marginBottom:6 }}>{svc.label}</div>
        {svc.desc && (
          <p style={{ fontSize:13,color:MT,lineHeight:1.65,marginBottom:svc.items ? 12 : 0,maxWidth:340 }}>{svc.desc}</p>
        )}
        {svc.items && (
          <ul style={{ listStyle:"none",display:"flex",flexDirection:"column",gap:4,marginBottom:isLg ? 16 : 0 }}>
            {svc.items.map(item => (
              <li key={item} style={{ display:"flex",alignItems:"center",gap:6,fontSize:12,color:MTL,fontWeight:500 }}>
                <div style={{ width:4,height:4,borderRadius:"50%",background:RED,flexShrink:0 }} />
                {item}
              </li>
            ))}
          </ul>
        )}
        {isLg && <BtnRed sm>Learn More <IcArrow /></BtnRed>}
      </div>
    </div>
  );
}

function ServicesGrid() {
  const [ref, vis] = useInView(0.05);
  return (
    <section ref={ref} style={{ padding: "clamp(52px,7vh,88px) clamp(16px,4vw,72px)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 8 }}>
          <Pill>What We Do</Pill>
        </div>
        <div className={`bm-fade d1${vis ? " in" : ""}`}>
          <h2 style={{ fontSize:"clamp(24px,3vw,44px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1,color:"#fff",marginBottom:8 }}>
            Services Bento Grid
          </h2>
          <p style={{ fontSize:"clamp(13.5px,1.3vw,15.5px)",color:MT,lineHeight:1.72,maxWidth:420,marginBottom:36 }}>
            Eight specialisms, one studio — everything to build a brand that commands attention.
          </p>
        </div>

        <div className="bm-bento r100">
          {/* Row 1–4: 3D Signage (c7×r4) | Brand (c5×r2) stacked on Print (c5×r2) | Web (c5×r4 — goes to col 8-12 since 7+5>12, placed via auto-flow) */}
          <SvcCard svc={SVCS[0]} delay={1} vis={vis} />
          <SvcCard svc={SVCS[2]} delay={2} vis={vis} />
          <SvcCard svc={SVCS[3]} delay={3} vis={vis} />
          <SvcCard svc={SVCS[1]} delay={2} vis={vis} />

          {/* Row 3 fill: Packaging (c4×r2) | Large Format (c3×r2) | [5 cols remain for web overflow] */}
          <SvcCard svc={SVCS[4]} delay={3} vis={vis} />
          <SvcCard svc={SVCS[5]} delay={4} vis={vis} />

          {/* Row 5: Merch (c5×r2) | Digital (c4×r2) | Stat accent (c3×r2) */}
          <SvcCard svc={SVCS[6]} delay={2} vis={vis} />
          <SvcCard svc={SVCS[7]} delay={3} vis={vis} />

          {/* Stat accent card */}
          <div
            className={`bm-bc bm-scl d5${vis ? " in" : ""} c3 r2`}
            style={{ background:"linear-gradient(135deg,#2a0606 0%,#1a1a1a 100%)",borderColor:"rgba(227,30,36,.28)",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"clamp(16px,2vw,24px)" }}
          >
            <div style={{ position:"relative",inset:0,background:"radial-gradient(circle at 30% 60%,rgba(227,30,36,.16) 0%,transparent 62%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1,display:"flex",flexDirection:"column",justifyContent:"space-between",height:"100%" }}>
              <Award size={20} color={RED} strokeWidth={1.5} />
              <div>
                <div style={{ fontSize:"clamp(28px,3.5vw,44px)",fontWeight:900,color:"#fff",lineHeight:1,letterSpacing:-1.2 }}>98%</div>
                <div style={{ fontSize:11.5,color:"rgba(255,255,255,.45)",marginTop:4,fontWeight:500 }}>Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 3: Process ───────────────────────────────────────
const STEPS = [
  { n: "01", Icon: MessageSquare, title: "Consultation",       desc: "We listen to your goals, audience and vision before a single pixel is drawn." },
  { n: "02", Icon: Box,           title: "Design & Concept",   desc: "Our studio crafts tailored concepts and reviews them with you until perfect." },
  { n: "03", Icon: Printer,       title: "Production",         desc: "Industry-grade equipment meets rigorous quality checks at every stage." },
  { n: "04", Icon: Truck,         title: "Delivery & Install", desc: "On-time delivery and professional installation, anywhere in Kenya.", red: true },
];

function Process() {
  const [ref, vis] = useInView(0.08);
  return (
    <section
      ref={ref}
      style={{ padding:"clamp(52px,7vh,88px) clamp(16px,4vw,72px)",background:S1,borderTop:`1px solid ${BD}`,borderBottom:`1px solid ${BD}` }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div className={`bm-fade${vis ? " in" : ""}`} style={{ display:"flex",justifyContent:"center",marginBottom:12 }}>
            <Pill>How We Work</Pill>
          </div>
          <h2 className={`bm-fade d1${vis ? " in" : ""}`} style={{ fontSize:"clamp(24px,3vw,44px)",fontWeight:900,color:"#fff",letterSpacing:-1 }}>
            From Brief to Brand
          </h2>
          <p className={`bm-fade d2${vis ? " in" : ""}`} style={{ fontSize:14.5,color:MT,marginTop:10,maxWidth:420,margin:"10px auto 0" }}>
            A clear process means no guesswork — just results, on time.
          </p>
        </div>

        <div className="bm-bento r90">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              className={`bm-bc bm-scl d${i + 1}${vis ? " in" : ""} c3 r3`}
              style={step.red
                ? { background:"linear-gradient(135deg,#1e0505 0%,#141414 100%)",borderColor:"rgba(227,30,36,.22)" }
                : { background: S1 }
              }
            >
              <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 80% 20%,rgba(227,30,36,.07) 0%,transparent 55%)",pointerEvents:"none" }} />
              <div style={{ position:"relative",zIndex:1,padding:"clamp(16px,2vw,26px)",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between" }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                  <span style={{ fontSize:"clamp(38px,5vw,56px)",fontWeight:900,color:"rgba(227,30,36,.16)",lineHeight:1,letterSpacing:-2 }}>{step.n}</span>
                  <IconBox sm><step.Icon size={15} color={RED} strokeWidth={1.6} /></IconBox>
                </div>
                <div>
                  <div style={{ fontSize:16,fontWeight:800,color:"#fff",marginBottom:7,letterSpacing:-.3 }}>{step.title}</div>
                  <p style={{ fontSize:13,color:MT,lineHeight:1.7 }}>{step.desc}</p>
                </div>
                {step.red && <BtnRed sm>Get Started <IcArrow /></BtnRed>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 4: Why Us ────────────────────────────────────────
const STATS = [
  { Icon: CheckCircle, n: "100+", l: "Projects Completed" },
  { Icon: Clock,       n: "24h",  l: "Response Time" },
  { Icon: Award,       n: "5+",   l: "Years Experience" },
  { Icon: Star,        n: "98%",  l: "Client Satisfaction" },
  { Icon: MapPin,      n: "KE",   l: "Nationwide Service" },
];

function WhyUs() {
  const [ref, vis] = useInView(0.08);
  return (
    <section ref={ref} style={{ padding: "clamp(52px,7vh,88px) clamp(16px,4vw,72px)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:16,marginBottom:36 }}>
          <div>
            <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 10 }}><Pill>Why Bestmark</Pill></div>
            <h2 className={`bm-fade d1${vis ? " in" : ""}`} style={{ fontSize:"clamp(24px,3vw,44px)",fontWeight:900,color:"#fff",letterSpacing:-1 }}>
              Numbers That Speak<br />For Themselves
            </h2>
          </div>
          <div className={`bm-fade d2${vis ? " in" : ""}`}>
            <BtnRed>Start a Project <IcArrow /></BtnRed>
          </div>
        </div>

        <div className="bm-bento r110">
          {STATS.map((stat, i) => (
            <div
              key={stat.n}
              className={`bm-bc bm-scl d${i + 1}${vis ? " in" : ""} c3 r2`}
              style={{ background:S1,padding:"clamp(18px,2vw,26px)",display:"flex",flexDirection:"column",justifyContent:"space-between" }}
            >
              <stat.Icon size={20} color={RED} strokeWidth={1.5} />
              <div>
                <div style={{ fontSize:"clamp(28px,3.5vw,46px)",fontWeight:900,color:"#fff",lineHeight:1,letterSpacing:-1.2 }}>{stat.n}</div>
                <div style={{ fontSize:11.5,color:MT,marginTop:4,fontWeight:500 }}>{stat.l}</div>
              </div>
            </div>
          ))}

          {/* Feature card — c3 r4 */}
          <div
            className={`bm-bc bm-scl d6${vis ? " in" : ""} c3 r4`}
            style={{ background:"linear-gradient(160deg,#220606 0%,#1a1a1a 55%)",borderColor:"rgba(227,30,36,.24)",padding:"clamp(20px,2.5vw,32px)",display:"flex",flexDirection:"column",justifyContent:"space-between" }}
          >
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 40% 30%,rgba(227,30,36,.15) 0%,transparent 60%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1,display:"flex",flexDirection:"column",justifyContent:"space-between",height:"100%",gap:16 }}>
              <Pill>Premium Quality</Pill>
              <div>
                <div style={{ fontSize:"clamp(17px,2vw,24px)",fontWeight:900,color:"#fff",lineHeight:1.1,letterSpacing:-.5,marginBottom:10 }}>
                  Premium quality solutions delivered with precision and creativity.
                </div>
                <p style={{ fontSize:13,color:MT,lineHeight:1.7 }}>
                  Every job goes through rigorous quality checks so you receive something you're proud to put your name on.
                </p>
              </div>
              <BtnRed sm>See Our Work <IcArrow /></BtnRed>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5: Gallery ───────────────────────────────────────
const GALLERY = [
  { src:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=80", cat:"3D Signage",  title:"3D Signage — Nairobi CBD",     tall:true  },
  { src:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80", cat:"Packaging",  title:"Luxury Packaging Design",        tall:false },
  { src:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",    cat:"Branding",   title:"Complete Brand Identity",         tall:false },
  { src:"https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",    cat:"Web Design", title:"E-commerce Website",              tall:true  },
  { src:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80", cat:"Merch",      title:"Promotional Merchandise Pack",    tall:false },
  { src:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",    cat:"Branding",   title:"Vehicle Fleet Branding",          tall:false },
];

// ✅ Extracted as its own component — useState is valid here
function GalleryCard({ item, index, vis }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`bm-bc bm-scl d${Math.min(index + 1, 6)}${vis ? " in" : ""} c4 ${item.tall ? "r4" : "r2"}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <img
        src={item.src}
        alt={item.title}
        loading="lazy"
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform .5s cubic-bezier(.22,1,.36,1)",
          transform: hov ? "scale(1.08)" : "scale(1)",
        }}
      />
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: hov
          ? "rgba(10,10,10,.82)"
          : "linear-gradient(0deg,rgba(10,10,10,.75) 0%,transparent 55%)",
        transition: "background .3s",
        display: "flex", flexDirection: "column",
        justifyContent: "flex-end", padding: 20,
      }}>
        <div style={{ fontSize:10,fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:RED,marginBottom:5 }}>
          {item.cat}
        </div>
        <div style={{ fontSize:"clamp(13px,1.4vw,16px)",fontWeight:800,color:"#fff",letterSpacing:-.3,marginBottom: hov ? 12 : 0,transition:"margin .3s" }}>
          {item.title}
        </div>
        {hov && <BtnGhost sm>View <IcArrow /></BtnGhost>}
      </div>
    </div>
  );
}

function Gallery() {
  const [ref, vis] = useInView(0.06);
  return (
    <section
      ref={ref}
      style={{ padding:"clamp(52px,7vh,88px) clamp(16px,4vw,72px)",background:S1,borderTop:`1px solid ${BD}` }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:16,marginBottom:36 }}>
          <div>
            <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 10 }}><Pill>Featured Work</Pill></div>
            <h2
              className={`bm-fade d1${vis ? " in" : ""}`}
              style={{ fontSize:"clamp(24px,3vw,44px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1,color:"#fff" }}
            >
              Projects We're{" "}
              <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:RED }}>Proud Of</span>
            </h2>
          </div>
          <div className={`bm-fade d2${vis ? " in" : ""}`}>
            <BtnGhost>Full Portfolio <IcChev /></BtnGhost>
          </div>
        </div>

        <div className="bm-bento r130">
          {GALLERY.map((item, index) => (
            // ✅ Each item renders as a proper React component, not a callback
            <GalleryCard key={item.title} item={item} index={index} vis={vis} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 6: Testimonials ──────────────────────────────────
const TSTS = [
  {
    name: "Amina Wanjiru", role: "CEO, Savanna Retail",
    av: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80",
    review: "Bestmark transformed our shopfront with stunning 3D signage. Customers now stop just to photograph it. Quality exceeded every expectation.",
  },
  {
    name: "David Ochieng", role: "Director, Horizon Properties",
    av: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    review: "From logo to website to branded merch — Bestmark handled our full rebrand. Consistent, sharp, and delivered on time. This team genuinely cares.",
  },
  {
    name: "Grace Muthoni", role: "Founder, Bloom Bakery",
    av: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    review: "The packaging they designed made our products feel truly premium. Sales improved within weeks. I'd recommend Bestmark to any business wanting to level up.",
  },
];

function Testimonials() {
  const [ref, vis] = useInView(0.08);
  return (
    <section ref={ref} style={{ padding: "clamp(52px,7vh,88px) clamp(16px,4vw,72px)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div className={`bm-fade${vis ? " in" : ""}`} style={{ display:"flex",justifyContent:"center",marginBottom:12 }}>
            <Pill>Client Stories</Pill>
          </div>
          <h2 className={`bm-fade d1${vis ? " in" : ""}`} style={{ fontSize:"clamp(24px,3vw,44px)",fontWeight:900,color:"#fff",letterSpacing:-1 }}>
            Trusted Across Kenya
          </h2>
        </div>

        <div className="bm-bento rauto">
          {TSTS.map((t, i) => (
            <div
              key={t.name}
              className={`bm-bc bm-scl d${i + 1}${vis ? " in" : ""} c4`}
              style={{ background:"linear-gradient(135deg,#1c1c1c 0%,#141414 100%)",padding:"clamp(20px,2.2vw,28px)",display:"flex",flexDirection:"column",gap:14 }}
            >
              <Quote size={22} color={RED} style={{ opacity: .6 }} />
              <div style={{ color: RED, fontSize: 13, letterSpacing: 1 }}>★★★★★</div>
              <p style={{ fontSize:13.5,color:MTL,lineHeight:1.74,fontStyle:"italic",flex:1 }}>"{t.review}"</p>
              <div style={{ display:"flex",alignItems:"center",gap:10,paddingTop:12,borderTop:`1px solid ${BD}` }}>
                <img
                  src={t.av}
                  alt={t.name}
                  loading="lazy"
                  style={{ width:40,height:40,borderRadius:"50%",objectFit:"cover",border:`1.5px solid rgba(227,30,36,.3)`,flexShrink:0 }}
                />
                <div>
                  <div style={{ fontSize:13.5,fontWeight:700,color:"#fff" }}>{t.name}</div>
                  <div style={{ fontSize:11.5,color:MT }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// // ─── SECTION 7: CTA ───────────────────────────────────────────
// const CONTACTS = [
//   { Icon: Phone,  label: "Phone",    val: "0794 437 498",               href: "tel:0794437498" },
//   { Icon: Mail,   label: "Email",    val: "bestmarkdesigner@gmail.com",  href: "mailto:bestmarkdesigner@gmail.com" },
//   { Icon: MapPin, label: "Location", val: "Nairobi, Kenya",             href: "#" },
// ];

// function CTA() {
//   const [ref, vis] = useInView(0.08);
//   return (
//     <section
//       ref={ref}
//       style={{ padding:"clamp(52px,7vh,88px) clamp(16px,4vw,72px)",background:S1,borderTop:`1px solid ${BD}` }}
//     >
//       <div style={{ maxWidth: 1120, margin: "0 auto" }}>
//         <div className="bm-bento r110">
//           {/* Main CTA card — c8 r3 */}
//           <div
//             className={`bm-bc bm-scl${vis ? " in" : ""} c8 r3`}
//             style={{ background:"linear-gradient(135deg,#1a0404 0%,#1c1c1c 50%,#1a0404 100%)",borderColor:"rgba(227,30,36,.22)",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center" }}
//           >
//             <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 55% at 50% 50%,rgba(227,30,36,.1) 0%,transparent 65%)",pointerEvents:"none" }} />
//             <div style={{ position:"relative",zIndex:1,padding:"clamp(28px,4vw,52px)" }}>
//               <div style={{ display:"flex",justifyContent:"center",marginBottom:16 }}><Pill>Let's Build Together</Pill></div>
//               <h2 style={{ fontSize:"clamp(24px,3.5vw,48px)",fontWeight:900,color:"#fff",lineHeight:1.05,letterSpacing:-1.5,marginBottom:12 }}>
//                 Ready To Elevate<br />
//                 <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:RED,filter:"drop-shadow(0 0 20px rgba(227,30,36,.38))" }}>
//                   Your Brand?
//                 </span>
//               </h2>
//               <p style={{ fontSize:14.5,color:MT,maxWidth:380,margin:"0 auto 24px" }}>
//                 Let's create something extraordinary together.
//               </p>
//               <div style={{ display:"flex",gap:11,justifyContent:"center",flexWrap:"wrap" }}>
//                 <BtnRed>Get Free Quote <IcArrow /></BtnRed>
//                 <BtnGhost>Call Us Now</BtnGhost>
//               </div>
//             </div>
//           </div>

//           {/* Contact cards — c4 r1 each */}
//           {CONTACTS.map((c, i) => (
//             <a
//               key={c.label}
//               href={c.href}
//               className={`bm-bc bm-scl d${i + 1}${vis ? " in" : ""} c4 r1`}
//               style={{ background:S1,textDecoration:"none",display:"flex",alignItems:"center",gap:12,padding:"clamp(14px,1.8vw,22px)" }}
//             >
//               <IconBox sm><c.Icon size={15} color={RED} strokeWidth={1.6} /></IconBox>
//               <div>
//                 <div style={{ fontSize:10,color:"rgba(255,255,255,.4)",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.3px",marginBottom:2 }}>{c.label}</div>
//                 <div style={{ fontSize:"clamp(12px,1.2vw,14px)",fontWeight:700,color:"#fff" }}>{c.val}</div>
//               </div>
//             </a>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// ─── Footer ───────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background:BG,borderTop:`1px solid ${BD}`,padding:"16px clamp(16px,4vw,72px)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10 }}>
      <div style={{ display:"flex",alignItems:"center",gap:9 }}>
        <div style={{ width:26,height:26,background:RED,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:"#fff",fontSize:12 }}>B</div>
        <span style={{ fontSize:12.5,fontWeight:700,color:"#fff" }}>Bestmark Designers</span>
      </div>
      <span style={{ fontSize:11.5,color:"rgba(255,255,255,.35)" }}>© 2025 Bestmark Designers. Nairobi, Kenya.</span>
      <div style={{ display:"flex",gap:18 }}>
        {["Privacy","Terms","Contact"].map(link => (
          <a key={link} href="#" style={{ fontSize:11.5,color:"rgba(255,255,255,.38)" }}>{link}</a>
        ))}
      </div>
    </footer>
  );
}

// ─── Page Root ────────────────────────────────────────────────
export default function ServicesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a
        href="#main"
        style={{ position:"absolute",left:-9999,top:0,zIndex:9999,background:RED,color:"#fff",padding:"8px 16px",fontWeight:700,fontSize:14 }}
      >
        Skip to main content
      </a>
      <main id="main">
        <Hero />
        <SecDiv />
        <ServicesGrid />
        <SecDiv />
        <Process />
        <WhyUs />
        <SecDiv />
        <Gallery />
        <SecDiv />
        <Testimonials />
        {/* <CTA /> */}
      </main>
      <Footer />
    </>
  );
}