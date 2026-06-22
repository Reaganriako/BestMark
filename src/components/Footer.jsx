import { useState, useRef, useEffect } from "react";
import {
   MessageCircle,
  Phone, Mail, MapPin, Clock, ChevronUp, ChevronDown,
  ArrowRight, Send, ExternalLink,
  Box, Palette, Printer, BookOpen, Package, Globe, Gift, Image,
} from "lucide-react";
import { FaceIcon, LinkedInLogoIcon, TwitterLogoIcon, InstagramLogoIcon } from "@radix-ui/react-icons";
// ─── Design Tokens ────────────────────────────────────────────
const R   = "#FF2B2B";
const RDK = "#CC1515";
const BG  = "#0A0A0A";
const S1  = "#111111";
const S2  = "#181818";
const BD  = "rgba(255,255,255,0.07)";
const MT  = "rgba(255,255,255,0.50)";
const MTL = "rgba(255,255,255,0.72)";

// ─── useInView ────────────────────────────────────────────────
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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@1,400;1,700&display=swap');

*,*::before,*::after { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #0A0A0A; color: #fff; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }
a { text-decoration: none; color: inherit; }
button { font-family: 'Inter', sans-serif; cursor: pointer; }

@keyframes ft-float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
@keyframes ft-pulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(1.6)} }
@keyframes ft-grad   { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
@keyframes ft-glow   { 0%,100%{box-shadow:0 0 24px rgba(255,43,43,.35)} 50%{box-shadow:0 0 48px rgba(255,43,43,.7)} }
@keyframes ft-spin   { to{transform:rotate(360deg)} }
@keyframes ft-slide  { from{transform:translateY(8px);opacity:0} to{transform:translateY(0);opacity:1} }
@keyframes ft-wa-pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }

/* ── Scroll reveal ── */
.ft-fade { opacity:0; transform:translateY(22px); transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1); }
.ft-fade.in { opacity:1; transform:none; }
.ft-scl  { opacity:0; transform:scale(.92); transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1); }
.ft-scl.in { opacity:1; transform:none; }
.d1{transition-delay:.07s} .d2{transition-delay:.14s} .d3{transition-delay:.21s}
.d4{transition-delay:.28s} .d5{transition-delay:.35s} .d6{transition-delay:.42s}

/* ── Pill ── */
.ft-pill { display:inline-flex;align-items:center;gap:8px;background:rgba(255,43,43,.11);border:1px solid rgba(255,43,43,.28);color:#FF2B2B;font-size:10.5px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:5px 14px;border-radius:100px; }
.ft-dot  { width:5px;height:5px;border-radius:50%;background:#FF2B2B;animation:ft-pulse 2s infinite;flex-shrink:0; }

/* ── Buttons ── */
.btn-r {
  background:#FF2B2B; color:#fff; border:none;
  padding:13px 28px; border-radius:8px; font-size:14px; font-weight:700;
  display:inline-flex; align-items:center; gap:8px;
  transition:background .2s,transform .15s,box-shadow .2s; white-space:nowrap;
}
.btn-r:hover { background:#CC1515; transform:translateY(-2px); box-shadow:0 10px 32px rgba(255,43,43,.42); }
.btn-r.lg { font-size:15.5px; padding:15px 34px; border-radius:9px; }
.btn-g {
  background:rgba(255,255,255,.06); color:#fff; border:1px solid rgba(255,255,255,.13);
  padding:13px 28px; border-radius:8px; font-size:14px; font-weight:600;
  display:inline-flex; align-items:center; gap:8px;
  transition:background .2s,border-color .2s,transform .15s; white-space:nowrap;
}
.btn-g:hover { background:rgba(255,43,43,.1); border-color:rgba(255,43,43,.32); transform:translateY(-2px); }
.btn-g.lg { font-size:15.5px; padding:15px 34px; border-radius:9px; }

/* ── Footer link hover ── */
.ft-link {
  display:inline-flex; align-items:center; gap:6px;
  color:rgba(255,255,255,.45); font-size:13.5px; font-weight:500;
  position:relative; padding-bottom:2px; transition:color .22s;
  background:none; border:none; text-align:left;
}
.ft-link::after {
  content:''; position:absolute; bottom:0; left:0; width:0; height:1.5px;
  background:#FF2B2B; border-radius:1px; transition:width .26s cubic-bezier(.22,1,.36,1);
}
.ft-link:hover { color:#fff; }
.ft-link:hover::after { width:100%; }

/* ── Social button ── */
.soc-btn {
  width:38px; height:38px; border-radius:9px;
  background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1);
  display:flex; align-items:center; justify-content:center;
  color:rgba(255,255,255,.5); cursor:pointer;
  transition:background .22s,color .22s,border-color .22s,transform .22s;
}
.soc-btn:hover { transform:translateY(-3px); }

/* ── Newsletter input ── */
.nl-input {
  flex:1; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1);
  border-radius:9px; padding:12px 16px; font-size:14px; color:#fff;
  font-family:'Inter',sans-serif; outline:none; transition:border-color .2s,background .2s;
}
.nl-input:focus { border-color:rgba(255,43,43,.42); background:rgba(255,43,43,.04); }
.nl-input::placeholder { color:rgba(255,255,255,.28); }

/* ── Accordion (mobile) ── */
.ft-acc-btn {
  width:100%; background:none; border:none; color:#fff;
  display:flex; justify-content:space-between; align-items:center;
  padding:14px 0; font-size:13px; font-weight:700; letter-spacing:1.6px;
  text-transform:uppercase; cursor:pointer; transition:color .2s;
}
.ft-acc-btn:hover { color:#FF2B2B; }
.ft-acc-body { overflow:hidden; transition:max-height .38s cubic-bezier(.22,1,.36,1),opacity .3s; }
.ft-acc-body.open  { opacity:1; }
.ft-acc-body.closed { max-height:0!important; opacity:0; }
.ft-acc-icon { flex-shrink:0; transition:transform .32s cubic-bezier(.22,1,.36,1); color:rgba(255,255,255,.38); }
.ft-acc-icon.open { transform:rotate(180deg); color:#FF2B2B; }

/* ── Back to top ── */
.btt {
  position:fixed; bottom:92px; right:24px; z-index:200;
  width:44px; height:44px; border-radius:10px;
  background:rgba(20,20,20,.9); backdrop-filter:blur(12px);
  border:1px solid rgba(255,43,43,.3);
  display:flex; align-items:center; justify-content:center;
  color:#fff; cursor:pointer;
  transition:opacity .3s,transform .3s,background .2s,box-shadow .2s;
  box-shadow:0 4px 20px rgba(0,0,0,.4);
}
.btt:hover { background:rgba(255,43,43,.18); box-shadow:0 6px 28px rgba(255,43,43,.35); transform:translateY(-2px); }
.btt.hidden { opacity:0; pointer-events:none; transform:translateY(12px); }

/* ── WhatsApp FAB ── */
.wa-fab {
  position:fixed; bottom:24px; right:24px; z-index:200;
  width:52px; height:52px; border-radius:14px;
  background:linear-gradient(135deg,#25d366,#1ebe5d);
  display:flex; align-items:center; justify-content:center;
  color:#fff; cursor:pointer; box-shadow:0 6px 28px rgba(37,211,102,.45);
  transition:transform .22s,box-shadow .22s;
  animation:ft-wa-pulse 3s ease-in-out infinite;
  border:none;
}
.wa-fab:hover { transform:scale(1.1); box-shadow:0 8px 36px rgba(37,211,102,.6); animation:none; }
.wa-tooltip {
  position:absolute; right:60px; top:50%; transform:translateY(-50%);
  background:rgba(15,15,15,.92); backdrop-filter:blur(10px);
  border:1px solid rgba(255,255,255,.1); border-radius:8px;
  padding:7px 12px; font-size:12.5px; font-weight:600; color:#fff;
  white-space:nowrap; pointer-events:none;
  opacity:0; transition:opacity .2s;
}
.wa-fab:hover .wa-tooltip { opacity:1; }

/* ── Divider ── */
.glow-div { height:1px; background:linear-gradient(90deg,transparent,rgba(255,43,43,.42),transparent); }

/* ── Hours row ── */
.hr-row { display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:12.5px; }
.hr-row:last-child { border-bottom:none; }
.hr-day { color:rgba(255,255,255,.55);font-weight:500; }
.hr-time { color:#fff;font-weight:700; }
.hr-closed { color:rgba(255,43,43,.8);font-weight:700; }

/* ── CTA section ── */
.ft-cta {
  padding:clamp(56px,8vh,96px) clamp(16px,5vw,80px);
  background:radial-gradient(ellipse 60% 50% at 50% 50%,rgba(255,43,43,.1) 0%,transparent 70%),
             linear-gradient(135deg,#1a0404 0%,#0a0a0a 50%,#1a0404 100%);
  position:relative;overflow:hidden;text-align:center;
}
.ft-cta-grid { position:absolute;inset:0;background-image:linear-gradient(rgba(255,43,43,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,43,43,.03) 1px,transparent 1px);background-size:54px 54px;pointer-events:none; }
.ft-cta-orb1 { position:absolute;top:20%;left:8%;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(255,43,43,.12) 0%,transparent 65%);pointer-events:none; }
.ft-cta-orb2 { position:absolute;bottom:15%;right:8%;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,43,43,.09) 0%,transparent 65%);pointer-events:none; }

/* ── Newsletter strip ── */
.nl-strip { background:#111;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07);padding:clamp(32px,5vh,52px) clamp(16px,5vw,80px); }
.nl-inner { max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,60px);align-items:center; }

/* ── Main footer ── */
.ft-main { background:#0A0A0A;padding:clamp(52px,7vh,88px) clamp(16px,5vw,80px) 0; }
.ft-cols { max-width:1280px;margin:0 auto;display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr 1.4fr;gap:clamp(20px,3vw,48px); }
.ft-col-head { font-size:11.5px;font-weight:700;color:rgba(255,255,255,.82);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:18px; }

/* ── Bottom bar ── */
.ft-bottom { max-width:1280px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:20px 0; }
.ft-bottom-links { display:flex;gap:20px;align-items:center; }
.ft-bottom-link { font-size:12px;color:rgba(255,255,255,.3);transition:color .2s;background:none;border:none;cursor:pointer; }
.ft-bottom-link:hover { color:#fff; }

/* ── Responsive ── */
@media(max-width:1080px) {
  .ft-cols { grid-template-columns:1fr 1fr; gap:28px; }
  .nl-inner { grid-template-columns:1fr; gap:20px; }
}
@media(max-width:640px) {
  .ft-cols { grid-template-columns:1fr; }
  .ft-bottom { flex-direction:column;text-align:center;gap:10px; }
  .ft-bottom-links { flex-wrap:wrap;justify-content:center; }
  .ft-cta-btns { flex-direction:column!important; align-items:center; }
}
:focus-visible { outline:2px solid #FF2B2B;outline-offset:3px;border-radius:4px; }
@media(prefers-reduced-motion:reduce) { * { animation-duration:.01ms!important;transition-duration:.01ms!important; } }
`;

// ─── Data ─────────────────────────────────────────────────────
const SERVICE_LINKS = [
  "3D Signage", "Branding & Identity", "Printing Services",
  "Book Printing", "Packaging Solutions", "Web Design",
  "Promotional Merchandise", "Large Format Printing",
];

const COMPANY_LINKS = ["About Us", "Portfolio", "Blog", "Careers", "Testimonials", "FAQs", "Contact Us"];

const RESOURCE_LINKS = [
  "Get a Quote", "Design Guidelines", "Printing Tips",
  "Book Printing Guide", "Branding Insights", "Support Center",
];

const SOCIALS = [
  {
    Icon: FaceIcon,       label: "Facebook",
    color: "#1877F2",     href: "#",
    hoverBg: "rgba(24,119,242,.2)", hoverBorder: "rgba(24,119,242,.5)",
  },
  {
    Icon: InstagramLogoIcon,      label: "Instagram",
    color: "#E1306C",     href: "#",
    hoverBg: "rgba(225,48,108,.2)", hoverBorder: "rgba(225,48,108,.5)",
  },
  {
    Icon: LinkedInLogoIcon,       label: "LinkedIn",
    color: "#0A66C2",     href: "#",
    hoverBg: "rgba(10,102,194,.2)", hoverBorder: "rgba(10,102,194,.5)",
  },
  {
    Icon: TwitterLogoIcon,        label: "TikTok",
    color: "#FF0050",     href: "#",
    hoverBg: "rgba(255,0,80,.2)",   hoverBorder: "rgba(255,0,80,.5)",
  },
  {
    Icon: MessageCircle,  label: "WhatsApp",
    color: "#25D366",     href: "https://wa.me/254794437498",
    hoverBg: "rgba(37,211,102,.2)", hoverBorder: "rgba(37,211,102,.5)",
  },
];

const HOURS = [
  { day: "Monday – Friday", time: "8:00 AM – 6:00 PM", closed: false },
  { day: "Saturday",        time: "9:00 AM – 4:00 PM", closed: false },
  { day: "Sunday",          time: "Closed",             closed: true  },
];

// ─── Social Button ────────────────────────────────────────────
function SocBtn({ Icon, label, color, href, hoverBg, hoverBorder }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="soc-btn"
      aria-label={`Follow on ${label}`}
      style={{
        color: hov ? color : "rgba(255,255,255,.5)",
        background: hov ? hoverBg : "rgba(255,255,255,.06)",
        borderColor: hov ? hoverBorder : "rgba(255,255,255,.1)",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <Icon size={17} />
    </a>
  );
}

// ─── Footer Link ──────────────────────────────────────────────
function FtLink({ children, href = "#", icon }) {
  return (
    <a href={href} className="ft-link">
      {icon && <span style={{ color: R, flexShrink: 0 }}>{icon}</span>}
      {children}
    </a>
  );
}

// ─── Mobile Accordion Column ──────────────────────────────────
function AccordionCol({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${BD}` }}>
      <button
        className="ft-acc-btn"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown className={`ft-acc-icon${open ? " open" : ""}`} size={16} />
      </button>
      <div
        className={`ft-acc-body${open ? " open" : " closed"}`}
        style={{ maxHeight: open ? "600px" : "0" }}
      >
        <div style={{ paddingBottom: 16 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── CTA Section ──────────────────────────────────────────────
function FooterCTA() {
  const [ref, vis] = useInView(0.1);
  return (
    <section className="ft-cta" ref={ref} aria-label="Call to action">
      <div className="ft-cta-grid" />
      <div className="ft-cta-orb1" />
      <div className="ft-cta-orb2" />
      {/* Floating shapes */}
      <div style={{ position:"absolute",top:"15%",left:"5%",width:48,height:48,border:"1.5px solid rgba(255,43,43,.18)",borderRadius:10,transform:"rotate(16deg)",animation:"ft-float 5.5s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"14%",right:"6%",width:30,height:30,background:"rgba(255,43,43,.1)",borderRadius:"50%",animation:"ft-float 7s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",top:"50%",right:"14%",width:16,height:16,background:R,borderRadius:"50%",opacity:.28,animation:"ft-float 6s ease-in-out infinite 1s",pointerEvents:"none" }} />

      <div style={{ maxWidth:1280,margin:"0 auto",position:"relative",zIndex:1 }}>
        <div className={`ft-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:22 }}>
          <div className="ft-pill"><span className="ft-dot" />Let's Get Started</div>
        </div>

        <h2
          className={`ft-fade d1${vis?" in":""}`}
          style={{ fontSize:"clamp(30px,4.8vw,64px)",fontWeight:900,lineHeight:1.04,letterSpacing:-1.8,color:"#fff",marginBottom:16 }}
        >
          Ready To Transform<br />
          <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:R,filter:"drop-shadow(0 0 24px rgba(255,43,43,.45))" }}>
            Your Brand?
          </span>
        </h2>

        <p
          className={`ft-fade d2${vis?" in":""}`}
          style={{ fontSize:"clamp(15px,1.5vw,17.5px)",color:MT,lineHeight:1.76,maxWidth:560,margin:"0 auto 40px" }}
        >
          Let's create powerful branding, signage, printing, packaging, book printing, and web experiences that help your business grow.
        </p>

        <div
          className={`ft-fade d3${vis?" in":""} ft-cta-btns`}
          style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginBottom:40 }}
        >
          <button className="btn-r lg">Get Free Quote <ArrowRight size={16} /></button>
          <a href="tel:254794437498" className="btn-g lg"><Phone size={15} /> Contact Us</a>
        </div>

        {/* Trust badges */}
        <div
          className={`ft-fade d4${vis?" in":""}`}
          style={{ display:"flex",justifyContent:"center",gap:"clamp(20px,4vw,52px)",flexWrap:"wrap" }}
        >
          {[
            "100+ Projects Completed",
            "98% Client Satisfaction",
            "24h Response Time",
            "Nationwide Delivery",
          ].map(b => (
            <div key={b} style={{ display:"flex",alignItems:"center",gap:8,fontSize:13,color:MT,fontWeight:500 }}>
              <div style={{ width:18,height:18,borderRadius:4,background:"rgba(255,43,43,.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={R} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter Strip ─────────────────────────────────────────
function NewsletterStrip() {
  const [ref, vis] = useInView(0.1);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSub = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setEmail("");
  };

  return (
    <div className="nl-strip" ref={ref}>
      <div className="nl-inner">
        {/* Left */}
        <div className={`ft-fade${vis?" in":""}`}>
          <div className="ft-pill" style={{ marginBottom:12 }}><span className="ft-dot" />Stay Updated</div>
          <h3 style={{ fontSize:"clamp(20px,2.5vw,30px)",fontWeight:900,color:"#fff",lineHeight:1.1,letterSpacing:-.5,marginBottom:8 }}>
            Never Miss an Update
          </h3>
          <p style={{ fontSize:"clamp(13.5px,1.3vw,15px)",color:MT,lineHeight:1.72,maxWidth:400 }}>
            Receive updates on branding, printing, design trends, and exclusive offers from our studio.
          </p>
        </div>
        {/* Right */}
        <div className={`ft-fade d2${vis?" in":""}`}>
          {sent ? (
            <div style={{ display:"flex",alignItems:"center",gap:10,background:"rgba(255,43,43,.1)",border:`1px solid rgba(255,43,43,.28)`,borderRadius:10,padding:"14px 20px",animation:"ft-slide .3s ease" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={R} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span style={{ fontSize:14,fontWeight:600,color:"#fff" }}>You're subscribed! Thank you.</span>
            </div>
          ) : (
            <form onSubmit={handleSub} style={{ display:"flex",flexDirection:"column",gap:10 }}>
              <div style={{ display:"flex",gap:10 }}>
                <input
                  className="nl-input"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  aria-label="Email address for newsletter"
                  required
                />
                <button type="submit" className="btn-r" style={{ padding:"12px 20px",flexShrink:0 }} aria-label="Subscribe">
                  <Send size={15} /> Subscribe
                </button>
              </div>
              <p style={{ fontSize:11.5,color:"rgba(255,255,255,.3)" }}>
                No spam, ever. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Footer ──────────────────────────────────────────────
function MainFooter() {
  const [ref, vis] = useInView(0.06);
  // Detect mobile for accordion
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const colLinks = (links) => (
    <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
      {links.map(l => (
        <FtLink key={l}>{l}</FtLink>
      ))}
    </div>
  );

  return (
    <footer
      ref={ref}
      role="contentinfo"
      style={{ background:BG, borderTop:`1px solid ${BD}` }}
    >
      <div className="ft-main">
        {isMobile ? (
          /* ── Mobile accordion layout ── */
          <div style={{ maxWidth:1280,margin:"0 auto" }}>
            {/* Brand col always visible */}
            <div className={`ft-fade${vis?" in":""}`} style={{ marginBottom:28,paddingBottom:24,borderBottom:`1px solid ${BD}` }}>
              <BrandCol />
            </div>
            {/* Accordion columns */}
            <AccordionCol title="Services">
              {colLinks(SERVICE_LINKS)}
            </AccordionCol>
            <AccordionCol title="Company">
              {colLinks(COMPANY_LINKS)}
            </AccordionCol>
            <AccordionCol title="Resources">
              {colLinks(RESOURCE_LINKS)}
            </AccordionCol>
            <AccordionCol title="Contact">
              <ContactCol />
            </AccordionCol>
          </div>
        ) : (
          /* ── Desktop 5-column layout ── */
          <div className="ft-cols">
            <div className={`ft-fade${vis?" in":""}`}><BrandCol /></div>
            <div className={`ft-fade d1${vis?" in":""}`}>
              <div className="ft-col-head">Services</div>
              {colLinks(SERVICE_LINKS)}
            </div>
            <div className={`ft-fade d2${vis?" in":""}`}>
              <div className="ft-col-head">Company</div>
              {colLinks(COMPANY_LINKS)}
            </div>
            <div className={`ft-fade d3${vis?" in":""}`}>
              <div className="ft-col-head">Resources</div>
              {colLinks(RESOURCE_LINKS)}
            </div>
            <div className={`ft-fade d4${vis?" in":""}`}><ContactCol /></div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ maxWidth:1280,margin:"44px auto 0",paddingLeft:"clamp(0px,5vw,80px)",paddingRight:"clamp(0px,5vw,80px)" }}>
        <div className="glow-div" />
      </div>

      {/* Bottom bar */}
      <div style={{ padding:"0 clamp(16px,5vw,80px) 28px" }}>
        <div className="ft-bottom">
          <span style={{ fontSize:12.5,color:"rgba(255,255,255,.3)" }}>
            © 2026 Bestmark Designers. All Rights Reserved.
          </span>
          <div className="ft-bottom-links">
            {["Privacy Policy","Terms & Conditions","Cookie Policy"].map(l => (
              <button key={l} className="ft-bottom-link">{l}</button>
            ))}
          </div>
          <span style={{ fontSize:12.5,color:"rgba(255,255,255,.28)" }}>
            Designed & Developed by{" "}
            <span style={{ color:R,fontWeight:600 }}>Bestmark Designers</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── Brand Column ─────────────────────────────────────────────
function BrandCol() {
  return (
    <>
      {/* Logo mark */}
      <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:14 }}>
        <div style={{ width:36,height:36,background:R,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:"#fff",fontSize:16,flexShrink:0 }}>B</div>
        <div>
          <div style={{ fontWeight:800,fontSize:14,letterSpacing:".8px",color:"#fff",lineHeight:1 }}>BESTMARK</div>
          <div style={{ color:R,fontSize:8.5,fontWeight:700,letterSpacing:"3.5px",marginTop:2 }}>DESIGNERS</div>
        </div>
      </div>

      {/* Tagline */}
      <div style={{ fontSize:12,fontWeight:700,color:R,letterSpacing:"2px",textTransform:"uppercase",marginBottom:14 }}>
        Design. Print. Brand. Grow.
      </div>

      {/* Description */}
      <p style={{ fontSize:13.5,color:MT,lineHeight:1.76,marginBottom:22,maxWidth:280 }}>
        Bestmark Designers is a creative branding and printing agency helping businesses stand out through professional signage, printing, packaging, book printing, promotional merchandise, and web design solutions.
      </p>

      {/* Socials */}
      <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
        {SOCIALS.map(s => (
          <SocBtn key={s.label} {...s} />
        ))}
      </div>
    </>
  );
}

// ─── Contact Column ───────────────────────────────────────────
function ContactCol() {
  return (
    <>
      <div className="ft-col-head">Contact Information</div>
      <div style={{ display:"flex",flexDirection:"column",gap:12,marginBottom:20 }}>
        {/* Phone */}
        <a
          href="tel:254794437498"
          style={{ display:"flex",alignItems:"center",gap:9,color:MTL,fontSize:13.5,fontWeight:500,transition:"color .2s" }}
          onMouseEnter={e=>e.currentTarget.style.color="#fff"}
          onMouseLeave={e=>e.currentTarget.style.color=MTL}
        >
          <div style={{ width:32,height:32,borderRadius:7,background:"rgba(255,43,43,.14)",border:"1px solid rgba(255,43,43,.26)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
            <Phone size={14} color={R} />
          </div>
          +254 794 437 498
        </a>
        {/* Emails */}
        {["info@bestmarkdesigner.com","bestmarkdesigner@gmail.com"].map(em => (
          <a
            key={em}
            href={`mailto:${em}`}
            style={{ display:"flex",alignItems:"flex-start",gap:9,color:MTL,fontSize:12.5,fontWeight:500,transition:"color .2s",wordBreak:"break-all" }}
            onMouseEnter={e=>e.currentTarget.style.color="#fff"}
            onMouseLeave={e=>e.currentTarget.style.color=MTL}
          >
            <div style={{ width:32,height:32,borderRadius:7,background:"rgba(255,43,43,.14)",border:"1px solid rgba(255,43,43,.26)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1 }}>
              <Mail size={14} color={R} />
            </div>
            {em}
          </a>
        ))}
        {/* Location */}
        <div style={{ display:"flex",alignItems:"center",gap:9,color:MTL,fontSize:13.5,fontWeight:500 }}>
          <div style={{ width:32,height:32,borderRadius:7,background:"rgba(255,43,43,.14)",border:"1px solid rgba(255,43,43,.26)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
            <MapPin size={14} color={R} />
          </div>
          Nairobi, Kenya
        </div>
      </div>

      {/* Hours */}
      <div style={{ background:"rgba(255,255,255,.03)",border:`1px solid ${BD}`,borderRadius:12,padding:"14px 16px" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10 }}>
          <Clock size={13} color={R} />
          <span style={{ fontSize:10.5,fontWeight:700,color:R,letterSpacing:"1.5px",textTransform:"uppercase" }}>Business Hours</span>
        </div>
        {HOURS.map(h => (
          <div className="hr-row" key={h.day}>
            <span className="hr-day">{h.day}</span>
            <span className={h.closed?"hr-closed":"hr-time"}>{h.time}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Back To Top ──────────────────────────────────────────────
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`btt${show?"":""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      style={{ opacity: show ? 1 : 0, pointerEvents: show ? "auto" : "none", transform: show ? "translateY(0)" : "translateY(12px)" }}
    >
      <ChevronUp size={20} />
    </button>
  );
}

// ─── WhatsApp FAB ─────────────────────────────────────────────
function WAFab() {
  return (
    <a
      href="https://wa.me/254794437498"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <div className="wa-tooltip">Chat with us!</div>
      <MessageCircle size={24} />
    </a>
  );
}

// ─── Root Export ──────────────────────────────────────────────
export default function Footer() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <FooterCTA />
      <div className="glow-div" />
      <NewsletterStrip />
      <div className="glow-div" />
      <MainFooter />
      <BackToTop />
      <WAFab />
    </>
  );
}