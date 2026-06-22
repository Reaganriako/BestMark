import { useState, useRef, useEffect } from "react";
import {
  Box, Palette, Printer, BookOpen, Package, Globe, Gift, Image,
  ArrowRight, ChevronRight, Phone, Mail, MapPin,
  Star, Quote, CheckCircle, Target, Eye, Heart,
  MessageSquare, Layers, Truck,
} from "lucide-react";
import { LinkedInLogoIcon, TwitterLogoIcon, InstagramLogoIcon } from "@radix-ui/react-icons";

// ─── Design Tokens ────────────────────────────────────────────
const R   = "#E31E24";
const RDK = "#C01019";
const BG  = "#0A0A0A";
const S1  = "#141414";
const S2  = "#1A1A1A";
const BD  = "rgba(255,255,255,0.07)";
const MT  = "rgba(255,255,255,0.52)";
const MTL = "rgba(255,255,255,0.75)";

// ─── useInView hook ───────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

// ─── Global CSS ───────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;1,400;1,700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#0A0A0A;color:#fff;font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{text-decoration:none;color:inherit}
button{font-family:'Inter',sans-serif;cursor:pointer}
img{display:block;max-width:100%}

/* ── Animations ── */
@keyframes ab-float  {0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes ab-pulse  {0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}
@keyframes ab-grad   {0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes ab-spin   {to{transform:rotate(360deg)}}

/* ── Scroll reveals ── */
.ab-fade{opacity:0;transform:translateY(26px);transition:opacity .68s cubic-bezier(.22,1,.36,1),transform .68s cubic-bezier(.22,1,.36,1)}
.ab-fade.in{opacity:1;transform:none}
.ab-scl{opacity:0;transform:scale(.9);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
.ab-scl.in{opacity:1;transform:none}
.ab-left{opacity:0;transform:translateX(-28px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.ab-left.in{opacity:1;transform:none}
.ab-right{opacity:0;transform:translateX(28px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.ab-right.in{opacity:1;transform:none}
.d1{transition-delay:.08s}.d2{transition-delay:.16s}.d3{transition-delay:.24s}
.d4{transition-delay:.32s}.d5{transition-delay:.40s}.d6{transition-delay:.48s}
.d7{transition-delay:.56s}.d8{transition-delay:.64s}

/* ── Cards ── */
.ab-card{
  background:#141414;border:1px solid rgba(255,255,255,.07);border-radius:18px;
  overflow:hidden;position:relative;
  transition:transform .32s cubic-bezier(.22,1,.36,1),border-color .28s,box-shadow .28s;
}
.ab-card:hover{
  transform:translateY(-4px) scale(1.007);
  border-color:rgba(227,30,36,.26);
  box-shadow:0 20px 56px rgba(0,0,0,.68);
}

/* ── Buttons ── */
.btn-r{
  background:#E31E24;color:#fff;border:none;
  padding:12px 26px;border-radius:8px;font-size:14px;font-weight:700;
  display:inline-flex;align-items:center;gap:8px;
  transition:background .2s,transform .15s,box-shadow .2s;white-space:nowrap;
}
.btn-r:hover{background:#C01019;transform:translateY(-2px);box-shadow:0 10px 30px rgba(227,30,36,.4)}
.btn-r.lg{font-size:15.5px;padding:14px 32px;border-radius:9px}
.btn-g{
  background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.13);
  padding:12px 26px;border-radius:8px;font-size:14px;font-weight:600;
  display:inline-flex;align-items:center;gap:8px;
  transition:background .2s,border-color .2s,transform .15s;white-space:nowrap;
}
.btn-g:hover{background:rgba(227,30,36,.1);border-color:rgba(227,30,36,.32);transform:translateY(-2px)}
.btn-g.lg{font-size:15.5px;padding:14px 32px;border-radius:9px}

/* ── Pill labels ── */
.pill{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(227,30,36,.11);border:1px solid rgba(227,30,36,.28);
  color:#E31E24;font-size:10.5px;font-weight:700;letter-spacing:2px;
  text-transform:uppercase;padding:5px 14px;border-radius:100px;
}
.dot{width:5px;height:5px;border-radius:50%;background:#E31E24;animation:ab-pulse 2s infinite;flex-shrink:0}

/* ── Dividers ── */
.glow-div{height:1px;background:linear-gradient(90deg,transparent,rgba(227,30,36,.42),transparent)}

/* ── Bento Grid ── */
.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
.bento.r100{grid-auto-rows:100px}
.bento.r110{grid-auto-rows:110px}
.bento.r120{grid-auto-rows:120px}
.bento.r130{grid-auto-rows:130px}
.bento.rauto{grid-auto-rows:auto}
.c3{grid-column:span 3}.c4{grid-column:span 4}.c5{grid-column:span 5}
.c6{grid-column:span 6}.c7{grid-column:span 7}.c8{grid-column:span 8}
.c9{grid-column:span 9}.c12{grid-column:span 12}
.r2{grid-row:span 2}.r3{grid-row:span 3}.r4{grid-row:span 4}

/* ── Section shell ── */
.sec{padding:clamp(60px,9vh,108px) clamp(16px,5vw,80px)}
.sec-inner{max-width:1240px;margin:0 auto}

/* ── Stats ── */
.stat-n{font-size:clamp(30px,4.5vw,56px);font-weight:900;color:#fff;line-height:1;letter-spacing:-2px}
.stat-n span{color:#E31E24}
.stat-l{font-size:12.5px;color:rgba(255,255,255,.42);margin-top:5px;font-weight:500}

/* ── Icon box ── */
.ibox{
  width:42px;height:42px;border-radius:9px;
  background:rgba(227,30,36,.14);border:1px solid rgba(227,30,36,.26);
  display:flex;align-items:center;justify-content:center;flex-shrink:0;
  transition:transform .28s;
}
.ab-card:hover .ibox{transform:scale(1.1)}

/* ── Process card ── */
.proc-num{font-size:clamp(40px,5vw,60px);font-weight:900;color:rgba(227,30,36,.14);line-height:1;letter-spacing:-2px}
.proc-title{font-size:17px;font-weight:800;color:#fff;margin-bottom:7px;letter-spacing:-.3px}
.proc-desc{font-size:13px;color:rgba(255,255,255,.48);line-height:1.7}

/* ── Team card ── */
.team-card{
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:18px;overflow:hidden;
  transition:transform .3s cubic-bezier(.22,1,.36,1),border-color .28s,box-shadow .28s;
}
.team-card:hover{transform:translateY(-5px);border-color:rgba(227,30,36,.24);box-shadow:0 20px 52px rgba(0,0,0,.6)}
.team-avatar{width:100%;aspect-ratio:1;object-fit:cover;display:block}
.team-body{padding:20px 22px}
.team-name{font-size:16px;font-weight:800;color:#fff;letter-spacing:-.3px;margin-bottom:3px}
.team-role{font-size:12px;color:#E31E24;font-weight:600;letter-spacing:.5px;text-transform:uppercase;margin-bottom:14px}
.team-socials{display:flex;gap:8px}
.team-soc{width:32px;height:32px;border-radius:7px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.5);transition:background .2s,color .2s,border-color .2s}
.team-soc:hover{background:rgba(227,30,36,.14);color:#E31E24;border-color:rgba(227,30,36,.28)}

/* ── Testimonial ── */
.tst-card{
  background:linear-gradient(135deg,#1c1c1c 0%,#141414 100%);
  border:1px solid rgba(255,255,255,.07);border-radius:18px;
  padding:clamp(22px,2.5vw,32px);display:flex;flex-direction:column;gap:14px;
  transition:border-color .28s,transform .28s;
}
.tst-card:hover{border-color:rgba(227,30,36,.2);transform:translateY(-3px)}
.tst-stars{display:flex;gap:3px}
.tst-review{font-size:14px;color:rgba(255,255,255,.7);line-height:1.75;font-style:italic;flex:1}
.tst-author{display:flex;align-items:center;gap:11px;padding-top:14px;border-top:1px solid rgba(255,255,255,.07)}
.tst-av{width:42px;height:42px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(227,30,36,.3);flex-shrink:0}
.tst-name{font-size:13.5px;font-weight:700;color:#fff}
.tst-role{font-size:11px;color:rgba(255,255,255,.4)}

/* ── CTA ── */
.cta-wrap{
  border-radius:22px;overflow:hidden;position:relative;
  padding:clamp(52px,7vw,88px) clamp(28px,5vw,72px);text-align:center;
  background:linear-gradient(135deg,#1a0404 0%,#1c1c1c 50%,#1a0404 100%);
  border:1px solid rgba(227,30,36,.2);
}
.cta-orb{
  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  width:500px;height:300px;
  background:radial-gradient(ellipse,rgba(227,30,36,.11) 0%,transparent 65%);
  pointer-events:none;
}

/* ── Story collage ── */
.story-collage{display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,130px);gap:9px;position:relative}
.sc-item{border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.06);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;position:relative}
.sc-item:hover{transform:scale(1.035) translateY(-3px);box-shadow:0 14px 40px rgba(0,0,0,.7),0 0 0 1.5px rgba(227,30,36,.3);z-index:2}
.sc-item img{width:100%;height:100%;object-fit:cover;display:block}
.sc-item::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(227,30,36,.09) 0%,transparent 55%);pointer-events:none}
.sc-tall{grid-row:span 2}
.sc-wide{grid-column:span 2}

/* ── Responsive ── */
@media(max-width:1024px){
  .bento{grid-template-columns:repeat(6,1fr)}
  .c3,.c4,.c5,.c6{grid-column:span 3}
  .c7,.c8,.c9,.c12{grid-column:span 6}
  .ab-story-grid{grid-template-columns:1fr!important}
  .ab-team-grid{grid-template-columns:repeat(2,1fr)!important}
}
@media(max-width:640px){
  .bento{grid-template-columns:repeat(2,1fr)}
  .c3,.c4,.c5,.c6,.c7,.c8,.c9,.c12{grid-column:span 2}
  .r3,.r4{grid-row:span 2}
  .ab-team-grid{grid-template-columns:1fr!important}
  .ab-tst-grid{grid-template-columns:1fr!important}
  .story-collage{grid-template-columns:1fr;grid-template-rows:repeat(5,120px)}
  .sc-tall{grid-row:span 1}
  .sc-wide{grid-column:span 1}
}
:focus-visible{outline:2px solid #E31E24;outline-offset:3px;border-radius:4px}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;

// ─── Data ─────────────────────────────────────────────────────
const STORY_IMGS = [
  { src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80", alt: "3D Signage Installation", cls: "sc-tall" },
  { src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&q=80", alt: "Printing Production" },
  { src: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80", alt: "Packaging Projects" },
  { src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80", alt: "Website Design Work" },
  { src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", alt: "Book Printing Samples", cls: "sc-wide" },
];

const VALUES = [
  { label: "Excellence",            desc: "Uncompromising quality in every project we touch." },
  { label: "Creativity",            desc: "Fresh ideas that make brands unforgettable." },
  { label: "Innovation",            desc: "Forward-thinking solutions for a changing world." },
  { label: "Integrity",             desc: "Honest, transparent partnerships built on trust." },
  { label: "Customer Satisfaction", desc: "Your success is the only measure that matters." },
  { label: "Reliability",           desc: "On time, every time — no excuses." },
];

const SERVICES_DATA = [
  { Icon: Box,      label: "3D Signage",            desc: "Shop fronts, illuminated letters, reception signs and wayfinding systems." },
  { Icon: Palette,  label: "Branding & Identity",   desc: "Logos, brand guidelines, stationery and social media kits." },
  { Icon: Printer,  label: "Printing Services",     desc: "Business cards, flyers, brochures, posters and catalogues." },
  { Icon: BookOpen, label: "Book Printing",         desc: "Professional book printing, binding and publishing solutions." },
  { Icon: Package,  label: "Packaging Solutions",   desc: "Paper bags, gift boxes, product packaging and custom labels." },
  { Icon: Globe,    label: "Web Design",            desc: "Fast, modern websites built to convert visitors into customers." },
  { Icon: Gift,     label: "Promotional Merch",     desc: "Branded mugs, t-shirts, caps and corporate gift sets." },
  { Icon: Image,    label: "Large Format Print",    desc: "Banners, rollups, vehicle wraps and window graphics." },
];

const STATS = [
  { n: "100", suffix: "+", l: "Projects Completed" },
  { n: "98",  suffix: "%", l: "Client Satisfaction" },
  { n: "24",  suffix: "hr", l: "Response Time" },
  { n: "5",   suffix: "+",  l: "Years Experience" },
];

const WHY_ITEMS = [
  "Professional Quality",
  "Creative Solutions",
  "Fast Turnaround",
  "Affordable Pricing",
  "Dedicated Support",
  "End-to-End Service",
];

const PROCESS_STEPS = [
  { n: "01", Icon: MessageSquare, title: "Discovery",   desc: "We listen to understand your goals, audience and market before anything else.", red: false },
  { n: "02", Icon: Palette,       title: "Design",      desc: "Creative concepts crafted for your brief, reviewed until they're unmistakably right.", red: false },
  { n: "03", Icon: Layers,        title: "Production",  desc: "Industry-grade production with rigorous quality checks at every stage.", red: false },
  { n: "04", Icon: Truck,         title: "Delivery",    desc: "On-time delivery and professional installation, anywhere across Kenya.", red: true },
];

const TEAM = [
  { name: "Reagan Kamau",   role: "Creative Director",     av: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Amina Hassan",   role: "Brand Strategist",      av: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80" },
  { name: "David Ochieng",  role: "Lead Designer",         av: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Grace Muthoni",  role: "Web Design Lead",       av: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

const TSTS = [
  { name: "James Kariuki",   role: "MD, Savvy Motors",        av: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", review: "Bestmark transformed our office and vehicle fleet branding. The quality is outstanding and the team delivered ahead of schedule. Couldn't be happier with the results." },
  { name: "Fatuma Hassan",   role: "Brand Manager, Nakuru Foods", av: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", review: "From packaging to signage to our website, Bestmark handled everything flawlessly. Our brand has never looked this good. I recommend them to every business owner I meet." },
  { name: "Pastor Njoroge",  role: "Founder, Grace Chapel",   av: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", review: "Bestmark printed our books and branded our entire premises beautifully. Professional, affordable and incredibly fast. They genuinely care about doing excellent work." },
];

// ─── Shared UI ────────────────────────────────────────────────
function Pill({ children }) {
  return <div className="pill"><span className="dot" />{children}</div>;
}

function SectionHeading({ children, sub, center = false, vis, delay = "" }) {
  return (
    <div style={{ textAlign: center ? "center" : "left" }}>
      <h2
        className={`ab-fade${delay}${vis ? " in" : ""}`}
        style={{ fontSize: "clamp(26px,3.8vw,50px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: -1.2, color: "#fff", marginBottom: sub ? 14 : 0 }}
      >
        {children}
      </h2>
      {sub && (
        <p
          className={`ab-fade d1${vis ? " in" : ""}`}
          style={{ fontSize: "clamp(14px,1.35vw,16.5px)", color: MT, lineHeight: 1.74, maxWidth: center ? 540 : 460, margin: center ? "0 auto" : "0" }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

function GlowDiv() { return <div className="glow-div" />; }

// ─── SECTION 1: Hero ──────────────────────────────────────────
function Hero() {
  const [ref, vis] = useInView(0.05);
  return (
    <section
      ref={ref}
      aria-label="About hero"
      style={{
        minHeight: "85vh",
        background: `radial-gradient(ellipse 70% 55% at 55% 35%,rgba(227,30,36,.1) 0%,transparent 68%),
                     radial-gradient(ellipse 40% 30% at 8% 80%,rgba(227,30,36,.05) 0%,transparent 60%),${BG}`,
        position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center",
        padding: "clamp(100px,14vh,160px) clamp(16px,5vw,80px) clamp(64px,8vh,96px)",
      }}
    >
      {/* Grid texture */}
      <div style={{ position:"absolute",inset:0,backgroundImage:`linear-gradient(rgba(227,30,36,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(227,30,36,.035) 1px,transparent 1px)`,backgroundSize:"56px 56px",pointerEvents:"none" }} />
      {/* Floating shapes */}
      <div style={{ position:"absolute",top:"18%",right:"7%",width:54,height:54,border:"1.5px solid rgba(227,30,36,.22)",borderRadius:11,transform:"rotate(22deg)",animation:"ab-float 5.5s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"22%",right:"20%",width:32,height:32,background:"rgba(227,30,36,.12)",borderRadius:"50%",animation:"ab-float 7s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",top:"60%",left:"3%",width:18,height:18,background:R,borderRadius:"50%",opacity:.28,animation:"ab-float 6s ease-in-out infinite",pointerEvents:"none" }} />

      <div style={{ maxWidth:1240,margin:"0 auto",width:"100%",position:"relative",zIndex:1 }}>
        <div className={`ab-fade${vis?" in":""}`} style={{ marginBottom:20 }}><Pill>About Bestmark Designers</Pill></div>

        <h1
          className={`ab-fade d1${vis?" in":""}`}
          style={{ fontSize:"clamp(38px,5.5vw,76px)",fontWeight:900,lineHeight:1.03,letterSpacing:-2.5,color:"#fff",maxWidth:820,marginBottom:22 }}
        >
          Building Brands That{" "}
          <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:R,filter:"drop-shadow(0 0 28px rgba(227,30,36,.5))" }}>
            Get Noticed
          </span>
        </h1>

        <p
          className={`ab-fade d2${vis?" in":""}`}
          style={{ fontSize:"clamp(15px,1.5vw,18px)",color:MT,lineHeight:1.76,maxWidth:580,marginBottom:40 }}
        >
          At Bestmark Designers, we combine creativity, innovation, and craftsmanship to help businesses stand out through exceptional branding, printing, signage, packaging, book printing, and digital solutions.
        </p>

        <div className={`ab-fade d3${vis?" in":""}`} style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
          <button className="btn-r lg">View Our Work <ArrowRight size={15} /></button>
          <button className="btn-g lg">Get Free Quote <ChevronRight size={15} /></button>
        </div>

        {/* Quick stats row */}
        <div
          className={`ab-fade d4${vis?" in":""}`}
          style={{ display:"flex",gap:"clamp(24px,4vw,56px)",flexWrap:"wrap",marginTop:56,paddingTop:40,borderTop:`1px solid ${BD}` }}
        >
          {[["100+","Projects Done"],["5+","Years in Kenya"],["98%","Happy Clients"],["8","Service Areas"]].map(([n,l]) => (
            <div key={l}>
              <div style={{ fontSize:"clamp(22px,3vw,36px)",fontWeight:900,color:R,lineHeight:1 }}>{n}</div>
              <div style={{ fontSize:12,color:MT,marginTop:4,fontWeight:500 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 2: Our Story ─────────────────────────────────────
function OurStory() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Our story" style={{ background: S1, borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div
          className="ab-story-grid"
          style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(32px,5vw,72px)",alignItems:"center" }}
        >
          {/* LEFT: collage */}
          <div className={`ab-left${vis?" in":""}`}>
            <div className="story-collage">
              {STORY_IMGS.map((img, i) => (
                <div key={i} className={`sc-item${img.cls ? " "+img.cls : ""}`}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: text */}
          <div className={`ab-right${vis?" in":""}`}>
            <div style={{ marginBottom:16 }}><Pill>Our Story</Pill></div>
            <h2 style={{ fontSize:"clamp(26px,3.2vw,44px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1,color:"#fff",marginBottom:22 }}>
              From a Printing Desk to a{" "}
              <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:R }}>Full-Service Studio</span>
            </h2>
            <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
              {[
                "Bestmark Designers was founded with one mission: to help businesses create memorable brands that leave lasting impressions.",
                "What started as a creative design and printing service has grown into a full-service branding agency offering signage, printing, packaging, promotional merchandise, book printing, and web design solutions.",
                "Today, we proudly work with startups, SMEs, schools, churches, NGOs, and corporate organisations across Kenya.",
              ].map((p, i) => (
                <p key={i} style={{ fontSize:"clamp(14.5px,1.4vw,16.5px)",color:i === 0 ? MTL : MT,lineHeight:1.76,fontWeight: i === 0 ? 500 : 400 }}>{p}</p>
              ))}
            </div>
            <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginTop:32 }}>
              <button className="btn-r">Our Services <ArrowRight size={14} /></button>
              <button className="btn-g">Get a Quote <ChevronRight size={14} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 3: Mission, Vision & Values ──────────────────────
function MissionVision() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Mission, vision and values">
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`ab-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>What Drives Us</Pill></div>
          <SectionHeading
            center
            sub="Every decision we make is guided by a clear purpose and a set of values we refuse to compromise on."
            vis={vis}
          >
            Mission, Vision & Values
          </SectionHeading>
        </div>

        <div className="bento rauto">
          {/* Mission — c4 */}
          <div className={`ab-card ab-scl d1${vis?" in":""} c4`} style={{ padding:"clamp(24px,2.5vw,36px)",minHeight:220,display:"flex",flexDirection:"column",justifyContent:"space-between",background:"linear-gradient(135deg,#1a0404 0%,#1a1a1a 100%)",borderColor:"rgba(227,30,36,.2)" }}>
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 80% 16%,rgba(227,30,36,.1) 0%,transparent 55%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1 }}>
              <div style={{ width:40,height:40,borderRadius:9,background:"rgba(227,30,36,.18)",border:"1px solid rgba(227,30,36,.3)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18 }}>
                <Target size={18} color={R} strokeWidth={1.6} />
              </div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:"1.8px",textTransform:"uppercase",color:R,marginBottom:8 }}>Mission</div>
              <h3 style={{ fontSize:"clamp(15px,1.6vw,20px)",fontWeight:800,color:"#fff",lineHeight:1.15,letterSpacing:-.4,marginBottom:10 }}>Our Purpose</h3>
              <p style={{ fontSize:13.5,color:MT,lineHeight:1.7 }}>To deliver creative branding and printing solutions that help businesses communicate, grow, and succeed across Kenya and beyond.</p>
            </div>
          </div>

          {/* Vision — c4 */}
          <div className={`ab-card ab-scl d2${vis?" in":""} c4`} style={{ padding:"clamp(24px,2.5vw,36px)",minHeight:220,display:"flex",flexDirection:"column",justifyContent:"space-between" }}>
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 20% 80%,rgba(227,30,36,.06) 0%,transparent 55%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1 }}>
              <div style={{ width:40,height:40,borderRadius:9,background:"rgba(227,30,36,.14)",border:"1px solid rgba(227,30,36,.26)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18 }}>
                <Eye size={18} color={R} strokeWidth={1.6} />
              </div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:"1.8px",textTransform:"uppercase",color:R,marginBottom:8 }}>Vision</div>
              <h3 style={{ fontSize:"clamp(15px,1.6vw,20px)",fontWeight:800,color:"#fff",lineHeight:1.15,letterSpacing:-.4,marginBottom:10 }}>Where We're Going</h3>
              <p style={{ fontSize:13.5,color:MT,lineHeight:1.7 }}>To become Africa's most trusted branding, printing, and creative solutions company — known for quality, innovation and results.</p>
            </div>
          </div>

          {/* Values — c4 r2 */}
          <div className={`ab-card ab-scl d3${vis?" in":""} c4 r2`} style={{ padding:"clamp(24px,2.5vw,36px)",background:"linear-gradient(160deg,#1a1a1a 0%,#141414 100%)" }}>
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 50% 20%,rgba(227,30,36,.06) 0%,transparent 55%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1,height:"100%",display:"flex",flexDirection:"column" }}>
              <div style={{ width:40,height:40,borderRadius:9,background:"rgba(227,30,36,.14)",border:"1px solid rgba(227,30,36,.26)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16 }}>
                <Heart size={18} color={R} strokeWidth={1.6} />
              </div>
              <div style={{ fontSize:11,fontWeight:700,letterSpacing:"1.8px",textTransform:"uppercase",color:R,marginBottom:6 }}>Core Values</div>
              <h3 style={{ fontSize:"clamp(15px,1.6vw,19px)",fontWeight:800,color:"#fff",marginBottom:18,letterSpacing:-.3 }}>What We Stand By</h3>
              <div style={{ display:"flex",flexDirection:"column",gap:10,flex:1 }}>
                {VALUES.map(v => (
                  <div key={v.label} style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
                    <div style={{ width:18,height:18,borderRadius:4,background:"rgba(227,30,36,.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1 }}>
                      <CheckCircle size={11} color={R} />
                    </div>
                    <div>
                      <div style={{ fontSize:13,fontWeight:700,color:"#fff",lineHeight:1.2 }}>{v.label}</div>
                      <div style={{ fontSize:11.5,color:MT,lineHeight:1.5,marginTop:1 }}>{v.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional stat cards bottom row */}
          <div className={`ab-card ab-scl d4${vis?" in":""} c4`} style={{ padding:"clamp(20px,2vw,28px)",minHeight:120,display:"flex",flexDirection:"column",justifyContent:"space-between" }}>
            <Star size={20} color={R} strokeWidth={1.5} />
            <div><div className="stat-n"><span>100</span>+</div><div className="stat-l">Projects Completed</div></div>
          </div>
          <div className={`ab-card ab-scl d5${vis?" in":""} c4`} style={{ padding:"clamp(20px,2vw,28px)",minHeight:120,display:"flex",flexDirection:"column",justifyContent:"space-between" }}>
            <CheckCircle size={20} color={R} strokeWidth={1.5} />
            <div><div className="stat-n"><span>98</span>%</div><div className="stat-l">Client Satisfaction</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 4: What We Do ────────────────────────────────────
function WhatWeDo() {
  const [ref, vis] = useInView(0.06);
  return (
    <section className="sec" ref={ref} aria-label="What we do" style={{ background: S1, borderTop:`1px solid ${BD}`, borderBottom:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:20,marginBottom:40 }}>
          <div>
            <div className={`ab-fade${vis?" in":""}`} style={{ marginBottom:12 }}><Pill>What We Do</Pill></div>
            <SectionHeading sub="Eight disciplines, one studio — a complete creative partner for your brand." vis={vis}>
              Eight Services,<br />One Roof
            </SectionHeading>
          </div>
          <div className={`ab-fade d3${vis?" in":""}`}>
            <button className="btn-r">All Services <ArrowRight size={14} /></button>
          </div>
        </div>

        <div className="bento r110">
          {SERVICES_DATA.map(({ Icon, label, desc }, i) => (
            <div
              key={label}
              className={`ab-card ab-scl d${Math.min(i%4+1,6)}${vis?" in":""} c3 r2`}
              style={{ padding:"clamp(18px,2.2vw,26px)",display:"flex",flexDirection:"column",justifyContent:"space-between" }}
            >
              <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 80% 16%,rgba(227,30,36,.06) 0%,transparent 55%)",pointerEvents:"none" }} />
              <div style={{ position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:12 }}>
                <div className="ibox"><Icon size={18} color={R} strokeWidth={1.6} /></div>
                <div>
                  <div style={{ fontSize:10,fontWeight:700,letterSpacing:"1.6px",textTransform:"uppercase",color:R,marginBottom:5 }}>Service</div>
                  <div style={{ fontSize:"clamp(14px,1.5vw,17px)",fontWeight:800,color:"#fff",letterSpacing:-.3,marginBottom:6 }}>{label}</div>
                  <p style={{ fontSize:13,color:MT,lineHeight:1.65 }}>{desc}</p>
                </div>
              </div>
              <button className="btn-g" style={{ fontSize:11.5,padding:"7px 14px",borderRadius:6,alignSelf:"flex-start",position:"relative",zIndex:1 }}>
                Learn More <ChevronRight size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5: Why Choose Us ─────────────────────────────────
function WhyUs() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Why choose us">
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`ab-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Why Bestmark</Pill></div>
          <SectionHeading center sub="The numbers tell one story. The reasons tell another." vis={vis}>
            Why Clients Choose Us
          </SectionHeading>
        </div>

        <div className="bento r110">
          {/* Stats */}
          {STATS.map((s, i) => (
            <div
              key={s.n}
              className={`ab-card ab-scl d${i+1}${vis?" in":""} c3 r2`}
              style={{ padding:"clamp(20px,2.2vw,30px)",display:"flex",flexDirection:"column",justifyContent:"space-between" }}
            >
              <CheckCircle size={20} color={R} strokeWidth={1.5} />
              <div><div className="stat-n"><span>{s.n}</span>{s.suffix}</div><div className="stat-l">{s.l}</div></div>
            </div>
          ))}

          {/* Nationwide */}
          <div className={`ab-card ab-scl d5${vis?" in":""} c3 r2`} style={{ padding:"clamp(20px,2.2vw,30px)",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"linear-gradient(135deg,#1a0404 0%,#1a1a1a 100%)",borderColor:"rgba(227,30,36,.2)" }}>
            <MapPin size={20} color={R} strokeWidth={1.5} />
            <div><div className="stat-n" style={{ fontSize:"clamp(22px,3vw,38px)" }}>Nation<span>wide</span></div><div className="stat-l">Kenya Coverage</div></div>
          </div>

          {/* Feature card */}
          <div
            className={`ab-card ab-scl d6${vis?" in":""} c9 r2`}
            style={{ padding:"clamp(24px,3vw,44px)",background:"linear-gradient(135deg,#1c0505 0%,#1a1a1a 60%)",borderColor:"rgba(227,30,36,.22)",display:"flex",flexDirection:"column",justifyContent:"space-between" }}
          >
            <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 80% 30%,rgba(227,30,36,.12) 0%,transparent 55%)",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1 }}>
              <div className="pill" style={{ marginBottom:18,display:"inline-flex" }}><span className="dot" />Why Choose Bestmark</div>
              <h3 style={{ fontSize:"clamp(18px,2.2vw,28px)",fontWeight:900,color:"#fff",letterSpacing:-.5,marginBottom:20,lineHeight:1.1 }}>
                A studio that cares as much<br />about your result as you do.
              </h3>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px 24px" }}>
                {WHY_ITEMS.map(item => (
                  <div key={item} style={{ display:"flex",alignItems:"center",gap:8,fontSize:13.5,color:MTL,fontWeight:500 }}>
                    <div style={{ width:18,height:18,borderRadius:4,background:"rgba(227,30,36,.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                      <CheckCircle size={11} color={R} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <button className="btn-r" style={{ alignSelf:"flex-start",marginTop:24,position:"relative",zIndex:1 }}>
              Start a Project <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 6: Process ───────────────────────────────────────
function OurProcess() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Our process" style={{ background: S1, borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`ab-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>How We Work</Pill></div>
          <SectionHeading center sub="Four clear steps. Zero guesswork. A result you'll be proud of." vis={vis}>
            From Brief to Brand
          </SectionHeading>
        </div>

        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10 }} className="ab-proc-grid">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.n}
              className={`ab-scl d${i+1}${vis?" in":""}`}
              style={{
                background: step.red ? "linear-gradient(135deg,#1e0505 0%,#141414 100%)" : S1,
                border: `1px solid ${step.red ? "rgba(227,30,36,.24)" : BD}`,
                borderRadius: 16, padding:"clamp(22px,2.5vw,32px)",
                minHeight: 210, display:"flex", flexDirection:"column", justifyContent:"space-between",
                position:"relative", transition:"border-color .3s,transform .3s",
              }}
            >
              <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle at 80% 16%,rgba(227,30,36,.07) 0%,transparent 55%)",pointerEvents:"none",borderRadius:16 }} />
              <div style={{ position:"relative",zIndex:1,display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                <span className="proc-num">{step.n}</span>
                <div className="ibox" style={{ width:36,height:36 }}><step.Icon size={15} color={R} strokeWidth={1.6} /></div>
              </div>
              <div style={{ position:"relative",zIndex:1 }}>
                <div className="proc-title">{step.title}</div>
                <p className="proc-desc">{step.desc}</p>
              </div>
              {step.red && (
                <button className="btn-r" style={{ fontSize:12,padding:"8px 16px",alignSelf:"flex-start",position:"relative",zIndex:1 }}>
                  Get Started <ArrowRight size={12} />
                </button>
              )}
              {/* Connector arrow */}
              {i < PROCESS_STEPS.length - 1 && (
                <div style={{ position:"absolute",right:-1,top:"50%",transform:"translateY(-50%) rotate(45deg)",width:10,height:10,borderTop:"2px solid rgba(227,30,36,.38)",borderRight:"2px solid rgba(227,30,36,.38)",zIndex:2 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 7: Team ──────────────────────────────────────────
function Team() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Team">
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`ab-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>The Team</Pill></div>
          <SectionHeading center sub="The people behind every brand, sign, and website we build." vis={vis}>
            Meet the Creative Minds<br />Behind Bestmark
          </SectionHeading>
        </div>

        <div
          className="ab-team-grid"
          style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16 }}
        >
          {TEAM.map((member, i) => (
            <div key={member.name} className={`team-card ab-scl d${i+1}${vis?" in":""}`}>
              <div style={{ overflow:"hidden",borderRadius:"14px 14px 0 0" }}>
                <img
                  className="team-avatar"
                  src={member.av}
                  alt={member.name}
                  loading="lazy"
                  style={{ transition:"transform .45s cubic-bezier(.22,1,.36,1)" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                />
              </div>
              <div className="team-body">
                <div className="team-name">{member.name}</div>
                <div className="team-role">{member.role}</div>
                <div className="team-socials">
                  {[LinkedInLogoIcon, TwitterLogoIcon, InstagramLogoIcon].map((Ic, si) => (
                    <a key={si} href="#" className="team-soc" aria-label={["LinkedIn","Twitter","Instagram"][si]}>
                      <Ic size={13} />
                    </a>
                  ))}   
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 8: Testimonials ──────────────────────────────────
function Testimonials() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Client testimonials" style={{ background: S1, borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`ab-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Client Stories</Pill></div>
          <SectionHeading center sub="Don't take our word for it — here's what our clients say." vis={vis}>
            Trusted Across Kenya
          </SectionHeading>
        </div>

        <div
          className="ab-tst-grid"
          style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12 }}
        >
          {TSTS.map((t, i) => (
            <div key={t.name} className={`tst-card ab-scl d${i+1}${vis?" in":""}`}>
              <Quote size={22} color={R} style={{ opacity:.6 }} />
              <div className="tst-stars">
                {[...Array(5)].map((_, si) => <Star key={si} size={12} fill={R} color={R} />)}
              </div>
              <p className="tst-review">"{t.review}"</p>
              <div className="tst-author">
                <img className="tst-av" src={t.av} alt={t.name} loading="lazy" />
                <div>
                  <div className="tst-name">{t.name}</div>
                  <div className="tst-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Root ─────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a
        href="#about-main"
        style={{ position:"absolute",left:-9999,top:0,zIndex:9999,background:R,color:"#fff",padding:"8px 16px",fontWeight:700,fontSize:14 }}
      >
        Skip to main content
      </a>
      <main id="about-main">
        <Hero />
        <GlowDiv />
        <OurStory />
        <GlowDiv />
        <MissionVision />
        <GlowDiv />
        <WhatWeDo />
        <GlowDiv />
        <WhyUs />
        <GlowDiv />
        <OurProcess />
        <GlowDiv />
        <Team />
        <GlowDiv />
        <Testimonials />
        
      </main>
    </>
  );
}