import { useState, useRef, useEffect, useCallback } from "react";
import {
  ArrowRight, ChevronRight, X, Search, ExternalLink,
  Box, Palette, Printer, BookOpen, Package, Globe, Gift, Image,
  Phone, Mail, MapPin, Star, Quote, ChevronLeft,
  CheckCircle, TrendingUp, Users, Award,
  ZoomIn,
} from "lucide-react";

// ─── Tokens ───────────────────────────────────────────────────
const R   = "#E31E24";
const RDK = "#C01019";
const BG  = "#0A0A0A";
const S1  = "#141414";
const S2  = "#1A1A1A";
const BD  = "rgba(255,255,255,0.07)";
const MT  = "rgba(255,255,255,0.52)";
const MTL = "rgba(255,255,255,0.75)";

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

// ─── Animated Counter ─────────────────────────────────────────
function Counter({ target, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const [ref, vis] = useInView(0.3);
  const started = useRef(false);
  useEffect(() => {
    if (!vis || started.current) return;
    started.current = true;
    const isInt = Number.isInteger(target);
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, target);
      setCount(isInt ? Math.round(current) : parseFloat(current.toFixed(1)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [vis, target, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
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

@keyframes pf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pf-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}
@keyframes pf-spin  {to{transform:rotate(360deg)}}
@keyframes pf-shimmer{0%,100%{opacity:.6}50%{opacity:1}}

.pf-fade{opacity:0;transform:translateY(24px);transition:opacity .68s cubic-bezier(.22,1,.36,1),transform .68s cubic-bezier(.22,1,.36,1)}
.pf-fade.in{opacity:1;transform:none}
.pf-scl{opacity:0;transform:scale(.9);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
.pf-scl.in{opacity:1;transform:none}
.pf-left{opacity:0;transform:translateX(-26px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.pf-left.in{opacity:1;transform:none}
.pf-right{opacity:0;transform:translateX(26px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.pf-right.in{opacity:1;transform:none}
.d1{transition-delay:.07s}.d2{transition-delay:.14s}.d3{transition-delay:.21s}
.d4{transition-delay:.28s}.d5{transition-delay:.35s}.d6{transition-delay:.42s}
.d7{transition-delay:.49s}.d8{transition-delay:.56s}

/* Buttons */
.btn-r{background:#E31E24;color:#fff;border:none;padding:12px 26px;border-radius:8px;font-size:14px;font-weight:700;display:inline-flex;align-items:center;gap:8px;transition:background .2s,transform .15s,box-shadow .2s;white-space:nowrap}
.btn-r:hover{background:#C01019;transform:translateY(-2px);box-shadow:0 10px 30px rgba(227,30,36,.42)}
.btn-r.lg{font-size:15.5px;padding:14px 32px;border-radius:9px}
.btn-g{background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.13);padding:12px 26px;border-radius:8px;font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:background .2s,border-color .2s,transform .15s;white-space:nowrap}
.btn-g:hover{background:rgba(227,30,36,.1);border-color:rgba(227,30,36,.32);transform:translateY(-2px)}
.btn-g.lg{font-size:15.5px;padding:14px 32px;border-radius:9px}

/* Pill */
.pill{display:inline-flex;align-items:center;gap:8px;background:rgba(227,30,36,.11);border:1px solid rgba(227,30,36,.28);color:#E31E24;font-size:10.5px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:5px 14px;border-radius:100px}
.dot{width:5px;height:5px;border-radius:50%;background:#E31E24;animation:pf-pulse 2s infinite;flex-shrink:0}
.gd{height:1px;background:linear-gradient(90deg,transparent,rgba(227,30,36,.42),transparent)}

/* Section */
.sec{padding:clamp(56px,8vh,100px) clamp(16px,5vw,80px)}
.sec-inner{max-width:1240px;margin:0 auto}

/* Filter tabs */
.filter-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:40px}
.filter-btn{
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  color:rgba(255,255,255,.65);font-size:12.5px;font-weight:600;letter-spacing:.3px;
  padding:8px 18px;border-radius:100px;transition:all .2s;white-space:nowrap;
}
.filter-btn:hover{background:rgba(227,30,36,.1);border-color:rgba(227,30,36,.28);color:#fff}
.filter-btn.active{background:#E31E24;border-color:#E31E24;color:#fff}

/* Project grid */
.proj-grid{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  grid-auto-rows:220px;
  gap:10px;
}

/* Project card */
.proj-card{
  border-radius:16px;overflow:hidden;position:relative;cursor:pointer;
  border:1px solid rgba(255,255,255,.06);
  transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s,border-color .35s;
}
.proj-card:hover{transform:scale(1.025) translateY(-4px);border-color:rgba(227,30,36,.3);box-shadow:0 20px 56px rgba(0,0,0,.7)}
.proj-card.tall{grid-row:span 2}
.proj-card.wide{grid-column:span 2}

.proj-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.proj-card:hover .proj-img{transform:scale(1.08)}

.proj-ov{
  position:absolute;inset:0;z-index:1;
  background:linear-gradient(0deg,rgba(10,10,10,.9) 0%,rgba(10,10,10,.4) 45%,rgba(10,10,10,.05) 100%);
  display:flex;flex-direction:column;justify-content:flex-end;padding:22px;
  transition:background .3s;
}
.proj-card:hover .proj-ov{background:rgba(10,10,10,.82)}

.proj-cat{font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#E31E24;margin-bottom:5px}
.proj-title{font-size:clamp(14px,1.5vw,18px);font-weight:800;color:#fff;letter-spacing:-.3px;line-height:1.2;margin-bottom:6px}
.proj-desc{font-size:12.5px;color:rgba(255,255,255,.6);line-height:1.6;margin-bottom:12px;display:none}
.proj-card:hover .proj-desc{display:block}
.proj-meta{display:flex;gap:12px;font-size:11px;color:rgba(255,255,255,.45);margin-bottom:12px;display:none}
.proj-card:hover .proj-meta{display:flex}
.proj-zoom{
  width:36px;height:36px;border-radius:8px;
  background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);
  display:flex;align-items:center;justify-content:center;color:#fff;
  opacity:0;transform:translateY(8px);transition:opacity .28s,transform .28s;
  backdrop-filter:blur(8px);
}
.proj-card:hover .proj-zoom{opacity:1;transform:translateY(0)}

/* Stats strip */
.stats-bar{display:grid;grid-template-columns:repeat(4,1fr)}
.stat-item{padding:clamp(22px,3vw,38px) clamp(14px,2.5vw,28px);text-align:center;position:relative}
.stat-item+.stat-item::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:1px;background:rgba(255,255,255,.08)}
.stat-big{font-size:clamp(30px,4.5vw,54px);font-weight:900;line-height:1;letter-spacing:-2px;color:#fff}
.stat-big span{color:#E31E24}
.stat-lbl{font-size:12.5px;color:rgba(255,255,255,.42);margin-top:6px;font-weight:500}

/* Search */
.search-wrap{position:relative;max-width:440px;margin-bottom:28px}
.search-input{
  width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);
  border-radius:10px;padding:11px 16px 11px 44px;font-size:14px;color:#fff;
  font-family:'Inter',sans-serif;outline:none;transition:border-color .2s;
}
.search-input:focus{border-color:rgba(227,30,36,.4)}
.search-input::placeholder{color:rgba(255,255,255,.3)}
.search-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:rgba(255,255,255,.35);pointer-events:none}

/* Case study */
.cs-card{background:#141414;border:1px solid rgba(255,255,255,.07);border-radius:20px;overflow:hidden;transition:border-color .3s,transform .3s}
.cs-card:hover{border-color:rgba(227,30,36,.22);transform:translateY(-3px)}
.cs-img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
.cs-body{padding:clamp(22px,2.5vw,34px)}
.cs-tag{font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#E31E24;margin-bottom:10px}
.cs-title{font-size:clamp(16px,1.8vw,22px);font-weight:900;color:#fff;letter-spacing:-.4px;margin-bottom:14px}
.cs-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:18px}
.cs-block-label{font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#E31E24;margin-bottom:5px}
.cs-block-val{font-size:13px;color:rgba(255,255,255,.65);line-height:1.65}
.cs-metrics{display:flex;gap:16px;margin-top:20px;flex-wrap:wrap}
.cs-metric{background:rgba(227,30,36,.1);border:1px solid rgba(227,30,36,.22);border-radius:8px;padding:8px 14px}
.cs-metric-n{font-size:18px;font-weight:900;color:#E31E24;line-height:1}
.cs-metric-l{font-size:10.5px;color:rgba(255,255,255,.5);margin-top:2px;font-weight:500}

/* Carousel */
.carousel-outer{overflow:hidden}
.carousel-track{display:flex;gap:16px;transition:transform .45s cubic-bezier(.22,1,.36,1)}
.carousel-item{flex:0 0 clamp(260px,30vw,360px);border-radius:14px;overflow:hidden;position:relative;aspect-ratio:4/3}
.carousel-item img{width:100%;height:100%;object-fit:cover;display:block}
.carousel-ov{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,10,.9) 0%,transparent 55%);padding:18px;display:flex;flex-direction:column;justify-content:flex-end}
.car-nav{display:flex;gap:10px;justify-content:center;margin-top:22px}
.car-btn{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;transition:background .2s,border-color .2s}
.car-btn:hover{background:rgba(227,30,36,.14);border-color:rgba(227,30,36,.32)}

/* Testimonials */
.tst-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.tst-card{background:linear-gradient(135deg,#1c1c1c 0%,#141414 100%);border:1px solid rgba(255,255,255,.07);border-radius:18px;padding:clamp(20px,2.2vw,28px);display:flex;flex-direction:column;gap:13px;transition:border-color .28s,transform .28s}
.tst-card:hover{border-color:rgba(227,30,36,.2);transform:translateY(-3px)}
.tst-review{font-size:13.5px;color:rgba(255,255,255,.68);line-height:1.75;font-style:italic;flex:1}
.tst-foot{display:flex;align-items:center;gap:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,.07)}
.tst-av{width:40px;height:40px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(227,30,36,.3);flex-shrink:0}

/* Client logos */
.logos-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
.logo-card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:18px 12px;display:flex;align-items:center;justify-content:center;transition:background .25s,border-color .25s,transform .25s}
.logo-card:hover{background:rgba(227,30,36,.06);border-color:rgba(227,30,36,.22);transform:translateY(-2px)}
.logo-card span{font-size:11.5px;font-weight:800;color:rgba(255,255,255,.3);text-align:center;letter-spacing:.5px;text-transform:uppercase;transition:color .25s}
.logo-card:hover span{color:rgba(255,255,255,.78)}

/* Behind scenes gallery */
.bts-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:160px;gap:9px}
.bts-item{border-radius:13px;overflow:hidden;position:relative}
.bts-item img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .45s cubic-bezier(.22,1,.36,1)}
.bts-item:hover img{transform:scale(1.07)}
.bts-item.wide{grid-column:span 2}
.bts-item.tall{grid-row:span 2}
.bts-ov{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,10,.7) 0%,transparent 55%);opacity:0;transition:opacity .3s}
.bts-item:hover .bts-ov{opacity:1}

/* Lightbox */
.lightbox{position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.96);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(12px)}
.lightbox-img{max-width:88vw;max-height:82vh;border-radius:12px;object-fit:contain;box-shadow:0 24px 80px rgba(0,0,0,.8)}
.lightbox-close{position:absolute;top:24px;right:24px;width:44px;height:44px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;transition:background .2s}
.lightbox-close:hover{background:rgba(227,30,36,.18)}
.lightbox-meta{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);text-align:center}
.lightbox-title{font-size:16px;font-weight:700;color:#fff;margin-bottom:4px}
.lightbox-cat{font-size:11.5px;color:#E31E24;font-weight:600;letter-spacing:1.4px;text-transform:uppercase}

/* CTA */
.cta-card{border-radius:22px;overflow:hidden;position:relative;padding:clamp(52px,7vw,88px) clamp(28px,5vw,72px);text-align:center;background:linear-gradient(135deg,#1a0404 0%,#1c1c1c 50%,#1a0404 100%);border:1px solid rgba(227,30,36,.2)}
.cta-orb{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:300px;background:radial-gradient(ellipse,rgba(227,30,36,.11) 0%,transparent 65%);pointer-events:none}

/* Responsive */
@media(max-width:1024px){
  .proj-grid{grid-template-columns:repeat(2,1fr)}
  .tst-grid{grid-template-columns:repeat(2,1fr)}
  .logos-grid{grid-template-columns:repeat(3,1fr)}
  .bts-grid{grid-template-columns:repeat(2,1fr)}
  .stats-bar{grid-template-columns:repeat(2,1fr)}
  .stat-item:nth-child(3)::before{display:none}
  .cs-row{grid-template-columns:1fr}
}
@media(max-width:640px){
  .proj-grid{grid-template-columns:1fr}
  .proj-card.wide,.proj-card.tall{grid-column:span 1;grid-row:span 1}
  .tst-grid{grid-template-columns:1fr}
  .logos-grid{grid-template-columns:repeat(2,1fr)}
  .bts-grid{grid-template-columns:1fr}
  .bts-item.wide,.bts-item.tall{grid-column:span 1;grid-row:span 1}
}
:focus-visible{outline:2px solid #E31E24;outline-offset:3px;border-radius:4px}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;

// ─── Data ─────────────────────────────────────────────────────
const FILTERS = [
  "All", "3D Signage", "Branding", "Printing",
  "Book Printing", "Packaging", "Web Design",
  "Merch", "Large Format",
];

const PROJECTS = [
  { id:1,  cat:"3D Signage",    title:"Corporate Reception Sign",       desc:"Illuminated 3D acrylic letters for a Nairobi headquarters lobby.", industry:"Finance", date:"Jan 2025", tall:true,  img:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=80" },
  { id:2,  cat:"Branding",      title:"Restaurant Brand Identity",      desc:"Full brand system: logo, menus, uniforms and signage.", industry:"Hospitality", date:"Feb 2025", img:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80" },
  { id:3,  cat:"Web Design",    title:"E-commerce Platform",           desc:"Responsive Shopify store with custom UI and SEO.", industry:"Retail", date:"Mar 2025", wide:true, img:"https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80" },
  { id:4,  cat:"Packaging",     title:"Luxury Skincare Packaging",     desc:"Premium paper bags, boxes and labels for a beauty brand.", industry:"Beauty", date:"Dec 2024", img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80" },
  { id:5,  cat:"Book Printing", title:"School Magazine",               desc:"Full-colour A4 magazine, 64 pages, perfect-bound.", industry:"Education", date:"Nov 2024", img:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" },
  { id:6,  cat:"Merch",         title:"Corporate Gift Set",            desc:"Branded mugs, pens, notebooks and tote bags.", industry:"Corporate", date:"Oct 2024", img:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80" },
  { id:7,  cat:"3D Signage",    title:"Illuminated Shop Front",        desc:"LED channel letters mounted on aluminium cladding.", industry:"Retail", date:"Sep 2024", tall:true, img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id:8,  cat:"Printing",      title:"Business Cards & Stationery",   desc:"Spot-UV business cards, letterheads and envelopes.", industry:"Law", date:"Aug 2024", img:"https://images.unsplash.com/photo-1572502742864-a72ab4a0ab83?w=600&q=80" },
  { id:9,  cat:"Branding",      title:"Church Brand Identity",         desc:"Logo, banners, bulletins and merchandise for a Nairobi church.", industry:"Religious", date:"Jul 2024", img:"https://images.unsplash.com/photo-1464692805480-a69dfaafdb0d?w=600&q=80" },
  { id:10, cat:"Large Format",  title:"Vehicle Fleet Branding",        desc:"Full wrap and partial graphics for a 12-vehicle fleet.", industry:"Logistics", date:"Jun 2024", wide:true, img:"https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80" },
  { id:11, cat:"Book Printing", title:"Church Hymnal Book",            desc:"320-page perfect-bound hymnal with full-colour cover.", industry:"Religious", date:"May 2024", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },
  { id:12, cat:"Web Design",    title:"NGO Portfolio Website",         desc:"Multi-page WordPress site with donation integration.", industry:"NGO", date:"Apr 2024", img:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
];

const CASE_STUDIES = [
  {
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    tag: "3D Signage",
    title: "Savanna Finance — HQ Rebrand & Signage",
    challenge: "An established finance firm needed its physical presence to match a premium digital rebrand.",
    solution: "We fabricated and installed 3D illuminated reception signage, external fascia letters, directional signage and boardroom branding.",
    result: "The client reported a 40% increase in walk-in confidence and consistent feedback from clients on their 'world-class' premises.",
    metrics: [{ n:"40%", l:"Walk-in confidence" },{ n:"3 weeks", l:"Design to install" },{ n:"12", l:"Signage pieces" }],
  },
  {
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    tag: "Full Rebrand",
    title: "Bloom Bakery — Complete Brand System",
    challenge: "A growing artisan bakery needed a brand strong enough to compete with established chains and open in malls.",
    solution: "Logo design, brand guidelines, packaging (bags, boxes, labels), staff uniforms, social media templates and a Shopify website.",
    result: "Bloom Bakery opened two new mall locations within six months of the rebrand. Social following grew 3× in 90 days.",
    metrics: [{ n:"3×", l:"Social growth" },{ n:"2", l:"New locations opened" },{ n:"90 days", l:"To full rollout" }],
  },
  {
    img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    tag: "Book Printing",
    title: "Grace Chapel — Annual Hymnal Print Run",
    challenge: "A fast-growing church needed 500 copies of a 320-page hymnal delivered for a Sunday launch with zero room for error.",
    solution: "We managed the entire print production: typesetting review, colour-managed printing, perfect binding and shrink-wrap delivery.",
    result: "All 500 copies delivered in 10 working days — three days ahead of the deadline. Zero defects reported.",
    metrics: [{ n:"500", l:"Books delivered" },{ n:"10 days", l:"Turnaround" },{ n:"0", l:"Defects" }],
  },
];

const CAROUSEL_ITEMS = [
  { img:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80", cat:"3D Signage",  title:"Nairobi CBD Reception Sign" },
  { img:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", cat:"Book Print",  title:"School Annual Magazine" },
  { img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80", cat:"Packaging",   title:"Luxury Skincare Range" },
  { img:"https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",     cat:"Web Design",  title:"E-commerce Platform" },
  { img:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",     cat:"Branding",    title:"Restaurant Brand System" },
  { img:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80",  cat:"Merch",       title:"Corporate Gift Set" },
];

const TSTS = [
  { name:"Amina Wanjiru",  role:"CEO, Savanna Retail",       service:"3D Signage",  av:"https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80", review:"Our new shopfront signage is breathtaking. Customers come specifically to photograph it. Bestmark delivered quality we didn't think was possible in Kenya." },
  { name:"David Ochieng",  role:"Director, Horizon Group",   service:"Full Rebrand",av:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", review:"Complete rebrand executed perfectly — logo, website, print, merch. Every single touchpoint was consistent and premium. Exceptional studio." },
  { name:"Grace Muthoni",  role:"Founder, Bloom Bakery",     service:"Packaging",   av:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", review:"The packaging transformed our products into a luxury brand overnight. We started getting stocked in premium supermarkets within two months." },
];

const CLIENT_LOGOS = [
  "Savanna Retail","Horizon Group","Bloom Bakery","Grace Chapel",
  "Nakuru Foods","Savvy Motors","Kenya NGO Alliance","Prestige Law",
  "Orbit Schools","FlexLogix KE","Summit Hotels","Crafted Brew",
];

const BTS_IMGS = [
  { src:"https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=80", alt:"Printing Process", cls:"wide" },
  { src:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80", alt:"Signage Installation", cls:"tall" },
  { src:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80", alt:"Packaging Production" },
  { src:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&q=80", alt:"Design Process" },
  { src:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80", alt:"Team Collaboration", cls:"wide" },
  { src:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80", alt:"Book Printing" },
  { src:"https://images.unsplash.com/photo-1572502742864-a72ab4a0ab83?w=400&q=80", alt:"Card Printing" },
];

// ─── Shared ───────────────────────────────────────────────────
function Pill({ children }) {
  return <div className="pill"><span className="dot" />{children}</div>;
}
function GD() { return <div className="gd" />; }

// ─── Lightbox ─────────────────────────────────────────────────
function Lightbox({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close lightbox"><X size={20} /></button>
      <img
        className="lightbox-img"
        src={project.img}
        alt={project.title}
        onClick={e => e.stopPropagation()}
      />
      <div className="lightbox-meta">
        <div className="lightbox-title">{project.title}</div>
        <div className="lightbox-cat">{project.cat}</div>
      </div>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────
function ProjectCard({ project, index, vis, onOpen }) {
  return (
    <div
      className={`proj-card pf-scl d${Math.min((index % 6) + 1, 6)}${vis ? " in" : ""}${project.tall ? " tall" : ""}${project.wide ? " wide" : ""}`}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title}`}
      onKeyDown={e => { if (e.key === "Enter") onOpen(project); }}
    >
      <img className="proj-img" src={project.img} alt={project.title} loading="lazy" />
      <div className="proj-ov">
        <div className="proj-cat">{project.cat}</div>
        <div className="proj-title">{project.title}</div>
        <div className="proj-desc">{project.desc}</div>
        <div className="proj-meta">
          <span>{project.industry}</span>
          <span>·</span>
          <span>{project.date}</span>
        </div>
        <div className="proj-zoom"><ZoomIn size={16} /></div>
      </div>
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────
function Hero() {
  const [ref, vis] = useInView(0.05);
  return (
    <section
      ref={ref}
      aria-label="Portfolio hero"
      style={{
        minHeight: "80vh",
        background: `radial-gradient(ellipse 70% 55% at 55% 35%,rgba(227,30,36,.1) 0%,transparent 68%),
                     radial-gradient(ellipse 40% 30% at 8% 80%,rgba(227,30,36,.05) 0%,transparent 60%),${BG}`,
        position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center",
        padding: "clamp(100px,14vh,160px) clamp(16px,5vw,80px) clamp(64px,8vh,96px)",
      }}
    >
      <div style={{ position:"absolute",inset:0,backgroundImage:`linear-gradient(rgba(227,30,36,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(227,30,36,.035) 1px,transparent 1px)`,backgroundSize:"56px 56px",pointerEvents:"none" }} />
      <div style={{ position:"absolute",top:"17%",right:"7%",width:52,height:52,border:"1.5px solid rgba(227,30,36,.22)",borderRadius:11,transform:"rotate(22deg)",animation:"pf-float 5.5s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"22%",right:"19%",width:30,height:30,background:"rgba(227,30,36,.12)",borderRadius:"50%",animation:"pf-float 7s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",top:"60%",left:"3%",width:16,height:16,background:R,borderRadius:"50%",opacity:.26,animation:"pf-float 6s ease-in-out infinite",pointerEvents:"none" }} />

      <div style={{ maxWidth:1240,margin:"0 auto",width:"100%",position:"relative",zIndex:1 }}>
        <div className={`pf-fade${vis?" in":""}`} style={{ marginBottom:18 }}><Pill>Our Portfolio</Pill></div>
        <h1
          className={`pf-fade d1${vis?" in":""}`}
          style={{ fontSize:"clamp(38px,5.5vw,74px)",fontWeight:900,lineHeight:1.03,letterSpacing:-2.5,color:"#fff",maxWidth:820,marginBottom:20 }}
        >
          Turning Creative{" "}
          <span style={{ fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:R,filter:"drop-shadow(0 0 28px rgba(227,30,36,.5))" }}>
            Ideas
          </span>
          {" "}Into Real Results
        </h1>
        <p className={`pf-fade d2${vis?" in":""}`} style={{ fontSize:"clamp(15px,1.5vw,17.5px)",color:MT,lineHeight:1.76,maxWidth:560,marginBottom:40 }}>
          Explore a collection of projects that showcase our expertise in branding, signage, printing, packaging, book printing, web design, and promotional merchandise.
        </p>
        <div className={`pf-fade d3${vis?" in":""}`} style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
          <button className="btn-r lg">Start Your Project <ArrowRight size={15} /></button>
          <button className="btn-g lg">Contact Us <ChevronRight size={15} /></button>
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────
function Stats() {
  const [ref, vis] = useInView(0.1);
  return (
    <div ref={ref} style={{ background:S1,borderTop:`1px solid ${BD}`,borderBottom:`1px solid ${BD}` }}>
      <div style={{ maxWidth:1240,margin:"0 auto" }}>
        <div className="stats-bar">
          {[
            { n:100, suffix:"+", l:"Completed Projects" },
            { n:50,  suffix:"+", l:"Happy Clients" },
            { n:8,   suffix:"+", l:"Service Categories" },
            { n:98,  suffix:"%", l:"Client Satisfaction" },
          ].map((s, i) => (
            <div key={s.l} className={`stat-item pf-fade d${i+1}${vis?" in":""}`}>
              <div className="stat-big">
                <span style={{ color:R }}><Counter target={s.n} suffix={s.suffix} /></span>
              </div>
              <div className="stat-lbl">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT GRID ─────────────────────────────────────────────
function ProjectGrid() {
  const [ref, vis]     = useInView(0.05);
  const [active, setActive] = useState("All");
  const [query,  setQuery]  = useState("");
  const [lb,     setLb]     = useState(null);

  const filtered = PROJECTS.filter(p => {
    const matchCat = active === "All" || p.cat === active ||
      (active === "Merch" && p.cat === "Merch") ||
      (active === "Branding" && p.cat === "Branding");
    const matchQ = query === "" || p.title.toLowerCase().includes(query.toLowerCase()) || p.cat.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const closeLb = useCallback(() => setLb(null), []);

  return (
    <section className="sec" ref={ref} aria-label="Project gallery">
      <div className="sec-inner">
        <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:20,marginBottom:32 }}>
          <div>
            <div className={`pf-fade${vis?" in":""}`} style={{ marginBottom:12 }}><Pill>Featured Work</Pill></div>
            <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(24px,3.5vw,46px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1.2,color:"#fff" }}>
              Our Completed Projects
            </h2>
          </div>
        </div>

        {/* Search */}
        <div className={`pf-fade d2${vis?" in":""} search-wrap`}>
          <Search className="search-icon" size={16} />
          <input
            className="search-input"
            type="search"
            placeholder="Search projects..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search projects"
          />
        </div>

        {/* Filter tabs */}
        <div className={`pf-fade d3${vis?" in":""} filter-bar`}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn${active === f ? " active" : ""}`}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="proj-grid">
          {filtered.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              vis={vis}
              onOpen={setLb}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign:"center",padding:"60px 0",color:MT,fontSize:15 }}>
            No projects found for "{query}" in "{active}".
          </div>
        )}
      </div>

      {lb && <Lightbox project={lb} onClose={closeLb} />}
    </section>
  );
}

// ─── CASE STUDIES ─────────────────────────────────────────────
function CaseStudies() {
  const [ref, vis] = useInView(0.06);
  return (
    <section className="sec" ref={ref} aria-label="Case studies" style={{ background:S1,borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:48 }}>
          <div className={`pf-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Deep Dives</Pill></div>
          <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(24px,3.5vw,46px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1.2,color:"#fff",marginBottom:12 }}>
            Case Studies
          </h2>
          <p className={`pf-fade d2${vis?" in":""}`} style={{ fontSize:"clamp(14px,1.35vw,16px)",color:MT,lineHeight:1.74,maxWidth:480,margin:"0 auto" }}>
            Three projects examined in detail — challenge, solution, process and results.
          </p>
        </div>

        <div style={{ display:"flex",flexDirection:"column",gap:24 }}>
          {CASE_STUDIES.map((cs, i) => (
            <div
              key={cs.title}
              className={`cs-card pf-scl d${i+1}${vis?" in":""}`}
              style={{ display:"grid",gridTemplateColumns:"1fr 1.4fr",alignItems:"stretch" }}
            >
              <div style={{ overflow:"hidden" }}>
                <img className="cs-img" src={cs.img} alt={cs.title} loading="lazy" style={{ height:"100%",objectFit:"cover",display:"block" }} />
              </div>
              <div className="cs-body">
                <div className="cs-tag">{cs.tag}</div>
                <div className="cs-title">{cs.title}</div>
                <div className="cs-row">
                  <div>
                    <div className="cs-block-label">Challenge</div>
                    <div className="cs-block-val">{cs.challenge}</div>
                  </div>
                  <div>
                    <div className="cs-block-label">Solution</div>
                    <div className="cs-block-val">{cs.solution}</div>
                  </div>
                  <div>
                    <div className="cs-block-label">Result</div>
                    <div className="cs-block-val">{cs.result}</div>
                  </div>
                </div>
                <div className="cs-metrics">
                  {cs.metrics.map(m => (
                    <div className="cs-metric" key={m.l}>
                      <div className="cs-metric-n">{m.n}</div>
                      <div className="cs-metric-l">{m.l}</div>
                    </div>
                  ))}
                </div>
                <button className="btn-r" style={{ marginTop:20,fontSize:13,padding:"10px 20px" }}>
                  Read Full Case Study <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CAROUSEL ─────────────────────────────────────────────────
function Carousel() {
  const [ref, vis] = useInView(0.08);
  const [idx, setIdx] = useState(0);
  const max = CAROUSEL_ITEMS.length - 3;
  const prev = () => setIdx(i => Math.max(0, i - 1));
  const next = () => setIdx(i => Math.min(max, i + 1));

  return (
    <section className="sec" ref={ref} aria-label="Project showcase">
      <div className="sec-inner">
        <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:16,marginBottom:32 }}>
          <div>
            <div className={`pf-fade${vis?" in":""}`} style={{ marginBottom:12 }}><Pill>Project Showcase</Pill></div>
            <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(22px,3vw,40px)",fontWeight:900,lineHeight:1.06,letterSpacing:-1,color:"#fff" }}>
              Browse By Category
            </h2>
          </div>
          <div style={{ display:"flex",gap:10 }}>
            <button className="car-btn" onClick={prev} aria-label="Previous" disabled={idx===0} style={{ opacity:idx===0?.4:1 }}>
              <ChevronLeft size={18} />
            </button>
            <button className="car-btn" onClick={next} aria-label="Next" disabled={idx>=max} style={{ opacity:idx>=max?.4:1 }}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="carousel-outer">
          <div
            className="carousel-track"
            style={{ transform:`translateX(calc(-${idx * (100/3)}% - ${idx * (16/3)}px))` }}
          >
            {CAROUSEL_ITEMS.map((item, i) => (
              <div key={i} className="carousel-item">
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="carousel-ov">
                  <div style={{ fontSize:10,fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:R,marginBottom:4 }}>{item.cat}</div>
                  <div style={{ fontSize:15,fontWeight:800,color:"#fff",letterSpacing:-.3 }}>{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────
function Testimonials() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Client testimonials" style={{ background:S1,borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <div className={`pf-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Client Stories</Pill></div>
          <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(22px,3vw,40px)",fontWeight:900,letterSpacing:-1,color:"#fff" }}>
            What Our Clients Say
          </h2>
        </div>
        <div className="tst-grid">
          {TSTS.map((t, i) => (
            <div key={t.name} className={`tst-card pf-scl d${i+1}${vis?" in":""}`}>
              <Quote size={22} color={R} style={{ opacity:.6 }} />
              <div style={{ display:"flex",gap:3 }}>
                {[...Array(5)].map((_, si) => <Star key={si} size={12} fill={R} color={R} />)}
              </div>
              <div style={{ fontSize:10.5,fontWeight:700,letterSpacing:"1.4px",textTransform:"uppercase",color:R }}>{t.service}</div>
              <p className="tst-review">"{t.review}"</p>
              <div className="tst-foot">
                <img className="tst-av" src={t.av} alt={t.name} loading="lazy" />
                <div>
                  <div style={{ fontSize:'13px',fontWeight:700,color:"#fff" }}>{t.name}</div>
                  <div style= {{ fontsize:'11px',color:MT }}>{t.role}</div> 
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CLIENT LOGOS ─────────────────────────────────────────────
function ClientLogos() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Trusted clients">
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <div className={`pf-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Trusted By</Pill></div>
          <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(22px,3vw,40px)",fontWeight:900,letterSpacing:-1,color:"#fff" }}>
            Trusted By Businesses Across Kenya
          </h2>
        </div>
        <div className="logos-grid">
          {CLIENT_LOGOS.map((name, i) => (
            <div key={name} className={`logo-card pf-fade d${Math.min(i % 6 + 1, 6)}${vis?" in":""}`}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BEHIND THE SCENES ────────────────────────────────────────
function BehindScenes() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} aria-label="Behind the scenes" style={{ background:S1,borderTop:`1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <div className={`pf-fade${vis?" in":""}`} style={{ display:"flex",justifyContent:"center",marginBottom:14 }}><Pill>Behind the Scenes</Pill></div>
          <h2 className={`pf-fade d1${vis?" in":""}`} style={{ fontSize:"clamp(22px,3vw,40px)",fontWeight:900,letterSpacing:-1,color:"#fff" }}>
            How the Work Gets Made
          </h2>
        </div>
        <div className="bts-grid">
          {BTS_IMGS.map((img, i) => (
            <div key={i} className={`bts-item pf-scl d${Math.min(i+1,6)}${vis?" in":""}${img.cls ? " "+img.cls : ""}`}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="bts-ov" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─── Root ─────────────────────────────────────────────────────
export default function PortfolioPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a href="#pf-main" style={{ position:"absolute",left:-9999,top:0,zIndex:9999,background:R,color:"#fff",padding:"8px 16px",fontWeight:700,fontSize:14 }}>
        Skip to main content
      </a>
      <main id="pf-main">
        <Hero />
        <Stats />
        <GD />
        <ProjectGrid />
        <GD />
        <CaseStudies />
        <GD />
        <Carousel />
        <GD />
        <Testimonials />
        <GD />
        <ClientLogos />
        <GD />
        <BehindScenes />
        <GD />
      
      </main>
    </>
  );
}