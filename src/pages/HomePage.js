"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Box, Palette, Printer, Package, Globe, Gift, Image, TrendingUp,
  ArrowRight, ChevronRight, Phone, Mail, MapPin, Star,
  CheckCircle, Zap, Award, Clock, Users, Menu, X,
  Instagram, Twitter, Facebook, Linkedin, Youtube, Truck, Quote, ChevronLeft, Send, ExternalLink,
} from "lucide-react";
import threeD from "../assets/images/2rd 3d signs.jpeg";
// import { ArrowRight } from "lucide-react";

// ─── Design Tokens ────────────────────────────────────────────
const R   = "#FF2B2B";
const RDK = "#CC1515";
const BG  = "#0A0A0A";
const S1  = "#141414";
const S2  = "#1A1A1A";
const BD  = "rgba(255,255,255,0.07)";
const MT  = "rgba(255,255,255,0.50)";
const MTL = "rgba(255,255,255,0.75)";
const GL  = "rgba(255,255,255,0.04)";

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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@1,400;1,700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;font-size:16px}
body{background:#0A0A0A;color:#fff;font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden;line-height:1.6}
img{display:block;max-width:100%}
a{text-decoration:none;color:inherit}
button{font-family:'Inter',sans-serif;cursor:pointer}
ul{list-style:none}

/* ── Keyframes ── */
@keyframes bm-float   {0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes bm-float2  {0%,100%{transform:translateY(0) rotate(6deg)}50%{transform:translateY(-8px) rotate(6deg)}}
@keyframes bm-pulse   {0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.7)}}
@keyframes bm-spin-slow{to{transform:rotate(360deg)}}
@keyframes bm-grad    {0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes bm-glow    {0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.05)}}
@keyframes bm-ticker  {0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes bm-slide-in{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}

/* ── Scroll animations ── */
.bm-fade{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.bm-fade.in{opacity:1;transform:none}
.bm-scl{opacity:0;transform:scale(.88);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}
.bm-scl.in{opacity:1;transform:none}
.bm-left{opacity:0;transform:translateX(-32px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.bm-left.in{opacity:1;transform:none}
.bm-right{opacity:0;transform:translateX(32px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.bm-right.in{opacity:1;transform:none}

.d1{transition-delay:.08s}.d2{transition-delay:.16s}.d3{transition-delay:.24s}
.d4{transition-delay:.32s}.d5{transition-delay:.40s}.d6{transition-delay:.48s}
.d7{transition-delay:.56s}.d8{transition-delay:.64s}

/* ── Base cards ── */
.bm-card{
  background:#141414;border:1px solid rgba(255,255,255,.07);border-radius:18px;
  overflow:hidden;position:relative;
  transition:transform .35s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s;
}
.bm-card:hover{
  transform:translateY(-5px) scale(1.008);
  border-color:rgba(255,43,43,.28);
  box-shadow:0 24px 64px rgba(0,0,0,.7);
}

/* ── Buttons ── */
.btn-r{
  background:#FF2B2B;color:#fff;border:none;
  padding:13px 28px;border-radius:8px;font-size:14px;font-weight:700;
  display:inline-flex;align-items:center;gap:8px;
  transition:background .2s,transform .15s,box-shadow .2s;white-space:nowrap;
}
.btn-r:hover{background:#CC1515;transform:translateY(-2px);box-shadow:0 12px 36px rgba(255,43,43,.4)}
.btn-r.lg{font-size:15.5px;padding:15px 34px;border-radius:9px}
.btn-r.sm{font-size:12px;padding:8px 16px;border-radius:6px}

.btn-g{
  background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.14);
  padding:13px 28px;border-radius:8px;font-size:14px;font-weight:600;
  display:inline-flex;align-items:center;gap:8px;
  transition:background .2s,border-color .2s,transform .15s;white-space:nowrap;
}
.btn-g:hover{background:rgba(255,43,43,.1);border-color:rgba(255,43,43,.35);transform:translateY(-2px)}
.btn-g.lg{font-size:15.5px;padding:15px 34px;border-radius:9px}

/* ── Pill labels ── */
.pill{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(255,43,43,.11);border:1px solid rgba(255,43,43,.28);
  color:#FF2B2B;font-size:10.5px;font-weight:700;letter-spacing:2px;
  text-transform:uppercase;padding:5px 14px;border-radius:100px;
}
.dot{width:5px;height:5px;border-radius:50%;background:#FF2B2B;animation:bm-pulse 2s infinite;flex-shrink:0}

/* ── Dividers ── */
.glow-div{height:1px;background:linear-gradient(90deg,transparent,rgba(255,43,43,.45),transparent)}

/* ── Glass ── */
.glass{background:rgba(255,255,255,.04);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.09)}

/* ── Bento grid ── */
.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:10px}
.bento.r100{grid-auto-rows:100px}
.bento.r110{grid-auto-rows:110px}
.bento.r120{grid-auto-rows:120px}
.bento.r130{grid-auto-rows:130px}
.bento.rauto{grid-auto-rows:auto}

.c2{grid-column:span 2}.c3{grid-column:span 3}.c4{grid-column:span 4}
.c5{grid-column:span 5}.c6{grid-column:span 6}.c7{grid-column:span 7}
.c8{grid-column:span 8}.c9{grid-column:span 9}.c12{grid-column:span 12}
.r2{grid-row:span 2}.r3{grid-row:span 3}.r4{grid-row:span 4}

/* ── Section shell ── */
.sec{padding:clamp(60px,9vh,110px) clamp(16px,5vw,80px)}
.sec-inner{max-width:1240px;margin:0 auto}
.sec-hdr{margin-bottom:clamp(32px,5vh,52px)}

255,.07);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:10px;color:#fff;display:flex}

/* ── Hero ── */
.hero{
  min-height:100vh;padding-top:72px;
  background:radial-gradient(ellipse 70% 55% at 65% 32%,rgba(255,43,43,.09) 0%,transparent 68%),
             radial-gradient(ellipse 40% 35% at 8% 80%,rgba(255,43,43,.05) 0%,transparent 60%),
             #0A0A0A;
  position:relative;overflow:hidden;
  display:flex;flex-direction:column;
}
.hero-grid{
  position:absolute;inset:0;
  background-image:linear-gradient(rgba(255,43,43,.035) 1px,transparent 1px),
                   linear-gradient(90deg,rgba(255,43,43,.035) 1px,transparent 1px);
  background-size:58px 58px;pointer-events:none;
}
.hero-inner{
  flex:1;max-width:1240px;margin:0 auto;width:100%;
  padding:clamp(48px,8vh,96px) clamp(16px,5vw,80px);
  display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(32px,5vw,72px);align-items:center;
}
.hero-h1{font-size:clamp(38px,5.5vw,74px);font-weight:900;line-height:1.03;letter-spacing:-2.5px;color:#fff;margin-bottom:20px}
.hero-h1 .ideas{
  font-family:'Playfair Display',serif;font-style:italic;font-weight:400;
  color:#FF2B2B;font-size:1.12em;letter-spacing:-.5px;
  display:inline-block;transform:rotate(-1.5deg);margin-right:4px;
  filter:drop-shadow(0 0 28px rgba(255,43,43,.5)) drop-shadow(0 0 64px rgba(255,43,43,.2));
}
.hero-sub{font-size:clamp(15px,1.5vw,17.5px);color:rgba(255,255,255,.58);line-height:1.76;max-width:520px;margin-bottom:40px}
.hero-btns{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:48px}
.hero-trust{display:flex;gap:clamp(16px,3vw,32px);flex-wrap:wrap}
.trust-item{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:600;color:rgba(255,255,255,.8)}
.trust-icon{color:#FF2B2B;flex-shrink:0}
.trust-sub{font-size:10.5px;font-weight:400;color:rgba(255,255,255,.4);display:block;margin-top:1px}

/* ── Hero collage ── */
.hero-collage{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,130px);gap:9px;position:relative}
.hc-item{border-radius:14px;overflow:hidden;box-shadow:0 6px 28px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.06);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;position:relative}
.hc-item:hover{transform:scale(1.04) translateY(-3px);box-shadow:0 16px 48px rgba(0,0,0,.7),0 0 0 1.5px rgba(255,43,43,.32);z-index:2}
.hc-item img{width:100%;height:100%;object-fit:cover;display:block}
.hc-item::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,43,43,.1) 0%,transparent 60%);pointer-events:none}
.hc-lg{grid-column:span 2;grid-row:span 2}
.hc-w{grid-column:span 2}
.hero-badge{position:absolute;bottom:-10px;left:-14px;z-index:3;background:rgba(16,16,16,.92);backdrop-filter:blur(14px);border:1px solid rgba(255,43,43,.32);border-radius:13px;padding:12px 18px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 32px rgba(0,0,0,.5)}
.badge-num{font-size:24px;font-weight:900;color:#FF2B2B;line-height:1}
.badge-stars{display:flex;gap:2px;margin-bottom:2px}
.badge-txt{font-size:11px;color:rgba(255,255,255,.55);font-weight:500;line-height:1.4}

/* ── Ticker ── */
.ticker-wrap{overflow:hidden;background:#141414;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07);padding:14px 0}
.ticker-track{display:flex;gap:0;animation:bm-ticker 28s linear infinite;white-space:nowrap}
.ticker-item{display:flex;align-items:center;gap:10px;padding:0 28px;font-size:12px;font-weight:600;color:rgba(255,255,255,.45);letter-spacing:1px;text-transform:uppercase}
.ticker-dot{width:5px;height:5px;border-radius:50%;background:#FF2B2B;flex-shrink:0}

/* ── Services bento ── */
.svc-card{background:#141414;border:1px solid rgba(255,255,255,.07);border-radius:16px;overflow:hidden;position:relative;cursor:pointer;transition:transform .3s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s}
.svc-card:hover{transform:translateY(-4px) scale(1.008);border-color:rgba(255,43,43,.3);box-shadow:0 20px 56px rgba(0,0,0,.65)}
.svc-card .svc-bg{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.svc-card:hover .svc-bg{transform:scale(1.07)}
.svc-ov-l{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,10,10,.95) 0%,rgba(10,10,10,.65) 55%,rgba(10,10,10,.12) 100%)}
.svc-ov-b{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,10,.97) 0%,rgba(10,10,10,.45) 52%,rgba(10,10,10,.08) 100%)}
.svc-body{position:relative;z-index:1;padding:clamp(18px,2.2vw,28px);height:100%;display:flex;flex-direction:column;justify-content:flex-end}
.svc-ibox{width:42px;height:42px;border-radius:9px;background:rgba(255,43,43,.16);border:1px solid rgba(255,43,43,.28);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-bottom:14px;transition:transform .3s}
.svc-card:hover .svc-ibox{transform:scale(1.12)}
.svc-cat{font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#FF2B2B;margin-bottom:5px}
.svc-name{font-size:clamp(14px,1.8vw,20px);font-weight:800;color:#fff;line-height:1.15;letter-spacing:-.4px;margin-bottom:6px}
.svc-desc{font-size:13px;color:rgba(255,255,255,.5);line-height:1.65;margin-bottom:12px;max-width:340px}
.svc-list{list-style:none;display:flex;flex-direction:column;gap:4px;margin-bottom:16px}
.svc-li{display:flex;align-items:center;gap:6px;font-size:12px;color:rgba(255,255,255,.72);font-weight:500}
.svc-li::before{content:'';width:4px;height:4px;border-radius:50%;background:#FF2B2B;flex-shrink:0}
.svc-badge{position:absolute;top:14px;right:14px;z-index:3;background:#FF2B2B;color:#fff;font-size:9px;font-weight:800;letter-spacing:1.3px;text-transform:uppercase;padding:3px 9px;border-radius:5px}

/* ── Portfolio masonry bento ── */
.port-card{border-radius:16px;overflow:hidden;position:relative;cursor:pointer;border:1px solid rgba(255,255,255,.07)}
.port-card .p-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.port-card:hover .p-img{transform:scale(1.08)}
.port-ov{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;justify-content:flex-end;padding:22px;background:linear-gradient(0deg,rgba(10,10,10,.82) 0%,transparent 55%);transition:background .3s}
.port-card:hover .port-ov{background:rgba(10,10,10,.85)}
.port-cat{font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#FF2B2B;margin-bottom:5px}
.port-title{font-size:clamp(13px,1.5vw,17px);font-weight:800;color:#fff;letter-spacing:-.3px;margin-bottom:0;transition:margin .3s}
.port-card:hover .port-title{margin-bottom:12px}
.port-btn{opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s}
.port-card:hover .port-btn{opacity:1;transform:translateY(0)}

/* ── Stats strip ── */
.stats-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:0}
.stat-item{padding:clamp(24px,3vw,40px) clamp(16px,2.5vw,32px);text-align:center;position:relative}
.stat-item+.stat-item::before{content:'';position:absolute;left:0;top:20%;bottom:20%;width:1px;background:rgba(255,255,255,.08)}
.stat-n{font-size:clamp(32px,4.5vw,58px);font-weight:900;color:#fff;line-height:1;letter-spacing:-2px}
.stat-l{font-size:12.5px;color:rgba(255,255,255,.45);margin-top:6px;font-weight:500;letter-spacing:.3px}
.stat-accent{color:#FF2B2B}

/* ── Process ── */
.proc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;position:relative}
.proc-card{background:#141414;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:clamp(22px,2.5vw,34px);position:relative;transition:border-color .3s,transform .3s}
.proc-card:hover{border-color:rgba(255,43,43,.25);transform:translateY(-3px)}
.proc-num{font-size:clamp(44px,5.5vw,64px);font-weight:900;color:rgba(255,43,43,.14);line-height:1;letter-spacing:-2px;margin-bottom:auto}
.proc-icon{width:40px;height:40px;border-radius:9px;background:rgba(255,43,43,.1);border:1px solid rgba(255,43,43,.22);display:flex;align-items:center;justify-content:center}
.proc-title{font-size:17px;font-weight:800;color:#fff;margin-bottom:8px;letter-spacing:-.3px}
.proc-desc{font-size:13px;color:rgba(255,255,255,.5);line-height:1.7}
.proc-connector{position:absolute;right:-5px;top:50%;transform:translateY(-50%) rotate(45deg);width:10px;height:10px;border-top:2px solid rgba(255,43,43,.4);border-right:2px solid rgba(255,43,43,.4);z-index:2}

/* ── Testimonials ── */
.tst-track{display:flex;gap:16px;transition:transform .45s cubic-bezier(.22,1,.36,1)}
.tst-card{background:linear-gradient(135deg,#1c1c1c 0%,#141414 100%);border:1px solid rgba(255,255,255,.07);border-radius:18px;padding:clamp(22px,2.5vw,32px);flex:0 0 calc(33.33% - 11px);display:flex;flex-direction:column;gap:16px;transition:border-color .3s}
.tst-card:hover{border-color:rgba(255,43,43,.22)}
.tst-stars{display:flex;gap:3px}
.tst-review{font-size:14px;color:rgba(255,255,255,.72);line-height:1.75;font-style:italic;flex:1}
.tst-author{display:flex;align-items:center;gap:12px;padding-top:14px;border-top:1px solid rgba(255,255,255,.07)}
.tst-avatar{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,43,43,.3);flex-shrink:0}
.tst-name{font-size:14px;font-weight:700;color:#fff}
.tst-role{font-size:11.5px;color:rgba(255,255,255,.42)}
.tst-controls{display:flex;gap:10px;justify-content:center;margin-top:28px}
.tst-btn{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;transition:background .2s,border-color .2s}
.tst-btn:hover{background:rgba(255,43,43,.15);border-color:rgba(255,43,43,.35)}
.tst-dots{display:flex;align-items:center;gap:7px}
.tst-dot{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.25);transition:background .2s,width .2s;cursor:pointer}
.tst-dot.active{background:#FF2B2B;width:20px;border-radius:3px}

/* ── CTA ── */
.cta-card{border-radius:22px;overflow:hidden;position:relative;padding:clamp(52px,7vw,88px) clamp(28px,5vw,72px);text-align:center;background:linear-gradient(135deg,#1a0404 0%,#1c1c1c 50%,#1a0404 100%);border:1px solid rgba(255,43,43,.2)}
.cta-orb{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:300px;background:radial-gradient(ellipse,rgba(255,43,43,.12) 0%,transparent 65%);pointer-events:none}

/* ── Footer ── */
.footer{background:#0A0A0A;border-top:1px solid rgba(255,255,255,.07);padding:clamp(48px,7vh,80px) clamp(16px,5vw,80px) 28px}
.footer-grid{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;gap:clamp(24px,4vw,60px);margin-bottom:52px}
.footer-logo-mark{width:36px;height:36px;background:#FF2B2B;border-radius:7px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;font-size:16px;flex-shrink:0}
.footer-h{font-size:12px;font-weight:700;color:rgba(255,255,255,.85);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:18px}
.footer-link{display:block;font-size:13.5px;color:rgba(255,255,255,.45);margin-bottom:10px;transition:color .2s}
.footer-link:hover{color:#fff}
.footer-social{display:flex;gap:10px;margin-top:20px}
.footer-soc-btn{width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.5);transition:background .2s,color .2s,border-color .2s}
.footer-soc-btn:hover{background:rgba(255,43,43,.14);color:#FF2B2B;border-color:rgba(255,43,43,.3)}
.newsletter-form{display:flex;gap:8px;margin-top:14px}
.newsletter-input{flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:7px;padding:10px 14px;font-size:13px;color:#fff;font-family:'Inter',sans-serif;outline:none;transition:border-color .2s}
.newsletter-input:focus{border-color:rgba(255,43,43,.4)}
.newsletter-input::placeholder{color:rgba(255,255,255,.3)}
.footer-bottom{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:22px;border-top:1px solid rgba(255,255,255,.07)}

/* ── Icon box ── */
.ibox{width:40px;height:40px;border-radius:9px;background:rgba(255,43,43,.14);border:1px solid rgba(255,43,43,.26);display:flex;align-items:center;justify-content:center;flex-shrink:0}

/* ── Responsive ── */
@media(max-width:1024px){
  .hero-inner{grid-template-columns:1fr}
  .bento{grid-template-columns:repeat(6,1fr)}
  .c3,.c4{grid-column:span 3}.c5,.c6{grid-column:span 3}
  .c7,.c8,.c9,.c12{grid-column:span 6}
  .stats-grid{grid-template-columns:repeat(3,1fr)}
  .stat-item:nth-child(4)::before,.stat-item:nth-child(4){border-left:none}
  .proc-grid{grid-template-columns:repeat(2,1fr)}
  .proc-connector{display:none}
  .tst-card{flex:0 0 calc(50% - 8px)}
  .footer-grid{grid-template-columns:1fr 1fr}
  .bm-nav-links,.bm-nav-cta{display:none!important}
  .bm-hamburger{display:flex!important}
}
@media(max-width:640px){
  .hero-collage{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(4,110px)}
  .hc-lg{grid-column:span 2;grid-row:span 2}
  .hc-w{grid-column:span 2;grid-row:span 1}
  .bento{grid-template-columns:repeat(2,1fr)}
  .c2,.c3,.c4,.c5,.c6,.c7,.c8,.c9,.c12{grid-column:span 2}
  .r3,.r4{grid-row:span 2}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .stat-item:nth-child(odd)::before{display:none}
  .proc-grid{grid-template-columns:1fr}
  .tst-card{flex:0 0 100%}
  .footer-grid{grid-template-columns:1fr}
}
:focus-visible{outline:2px solid #FF2B2B;outline-offset:3px;border-radius:4px}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;

// ─── Data ─────────────────────────────────────────────────────
const NAV_LINKS = ["Home", "About", "Services", "Portfolio", "Blog", "Contact"];

const SERVICES = [
  {
    Icon: Box, label: "3D Signage", cat: "Signage", gridClass: "c7 r4",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=82",
    items: ["Shop & Fascia Signs", "Illuminated Channel Letters", "Reception Signs", "Wayfinding Systems"],
    tag: "Popular", desc: "Make your brand impossible to ignore with premium fabricated and illuminated signage.", large: true,
  },
  {
    Icon: Globe, label: "Web Design & Dev", cat: "Digital", gridClass: "c5 r4",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=80",
    items: ["Responsive Design", "SEO Optimised", "E-commerce Ready", "Fast & Secure"],
    tag: "New", tagDark: true, desc: "Modern, fast websites built to convert visitors into customers.", large: true,
  },
  {
    Icon: Palette, label: "Brand Identity", cat: "Branding", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",
    desc: "Logos, brand guides, stationery & social media kits.",
  },
  {
    Icon: Printer, label: "Printing Services", cat: "Print", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&q=80",
    desc: "Business cards, flyers, brochures & posters.",
  },
  {
    Icon: Package, label: "Packaging Solutions", cat: "Packaging", gridClass: "c4 r2",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&q=80",
    desc: "Branded bags, boxes, product packaging & labels.",
  },
  {
    Icon: Gift, label: "Promotional Merch", cat: "Merchandise", gridClass: "c5 r2",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80",
    desc: "Mugs, t-shirts, caps & corporate gift sets.",
  },
  {
    Icon: Image, label: "Large Format Print", cat: "Large Format", gridClass: "c3 r2",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "Banners, rollups & vehicle wraps.",
  },
  {
    Icon: TrendingUp, label: "Digital Marketing", cat: "Marketing", gridClass: "c4 r2",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
    desc: "Social media design, ad creatives & campaigns.",
  },
];

const PORTFOLIO = [
  { src: threeD, cat: "3D Signage",  title: "Nairobi CBD Shopfront", tall: true },
  { src: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80", cat: "Packaging",  title: "Luxury Brand Packaging" },
  { src: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80",    cat: "Branding",   title: "Corporate Identity System" },
  { src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=80",    cat: "Web Design", title: "E-commerce Platform", tall: true },
  { src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&q=80", cat: "Merch",      title: "Promotional Merchandise Pack" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",    cat: "Printing",   title: "Book Printing" },
];

const STATS = [
  { n: "100", suffix: "+", l: "Projects Completed", Icon: CheckCircle },
  { n: "98",  suffix: "%", l: "Client Satisfaction", Icon: Star },
  { n: "24",  suffix: "hr", l: "Response Time", Icon: Clock },
  { n: "5",   suffix: "+", l: "Years Experience", Icon: Award },
  { n: "KE",  suffix: "", l: "Nationwide Service", Icon: MapPin },
];

const PROCESS = [
  { n: "01", Icon: Phone,    title: "Consultation",       desc: "We listen deeply — your goals, your audience, your market. Only then do we pick up a pencil." },
  { n: "02", Icon: Palette,  title: "Design & Strategy",  desc: "Concepts crafted for your brief, reviewed with you until they're unmistakably right." },
  { n: "03", Icon: Printer,  title: "Production",         desc: "Industry-grade output. Every job is quality-checked before it ever leaves our studio." },
  { n: "04", Icon: Truck,    title: "Delivery & Install",  desc: "On-time delivery and professional installation, anywhere across Kenya.", red: true },
];

const TSTS_DATA = [
  { name: "Amina Wanjiru",  role: "CEO, Savanna Retail",       av: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80", review: "Bestmark transformed our shopfront with stunning 3D signage. Customers now stop just to photograph it — it's become a landmark. Truly exceptional quality." },
  { name: "David Ochieng",  role: "Director, Horizon Properties", av: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", review: "Full rebrand — logo, website, merch, signage. Consistent, sharp, delivered ahead of schedule. Bestmark operates at a genuinely premium level." },
  { name: "Grace Muthoni",  role: "Founder, Bloom Bakery",     av: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", review: "The packaging design made our products feel truly luxury. Sales lifted within weeks of launch. I tell every founder I know: go to Bestmark." },
  { name: "James Kariuki",  role: "MD, Savvy Motors",          av: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", review: "Vehicle branding and office signage done to an incredibly high spec. The team was professional, fast, and the result was better than we imagined." },
  { name: "Fatuma Hassan",  role: "Brand Manager, Nakuru Foods", av: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", review: "From brief to delivery in under two weeks. The branding they created has become the thing people remember us by. Outstanding team, outstanding work." },
];

const TICKER_ITEMS = [
  "3D Signage", "Brand Identity", "Printing", "Packaging", "Web Design", "Promotional Merch",
  "Large Format", "Digital Marketing", "Neon Signs", "Vehicle Branding", "Corporate Gifts",
];

const FOOTER_SERVICES = ["3D Signage","Brand Identity","Printing Services","Packaging Solutions","Web Design","Promotional Merch","Large Format","Digital Marketing"];
const FOOTER_LINKS    = ["About Us","Portfolio","Our Process","Testimonials","Blog","Careers","Privacy Policy","Terms of Service"];

const COLLAGE_IMGS = [
  { src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=82", alt: "3D Building Signage", cls: "hc-lg" },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", alt: "Neon Signage" },
  { src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&q=80", alt: "Large Format Printing" },
  { src: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80", alt: "Branded Packaging" },
  { src: "https://images.unsplash.com/photo-1572502742864-a72ab4a0ab83?w=400&q=80", alt: "Business Cards" },
  { src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80", alt: "Web Design Mockup", cls: "hc-w" },
];

// ─── Shared UI ────────────────────────────────────────────────
function Pill({ children }) {
  return <div className="pill"><span className="dot" />{children}</div>;
}

function SectionHeader({ pill, heading, sub, center = false, vis }) {
  return (
    <div className={`sec-hdr${center ? " text-center" : ""}`} style={center ? { textAlign: "center" } : {}}>
      <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 14, display: "flex", justifyContent: center ? "center" : "flex-start" }}>
        <Pill>{pill}</Pill>
      </div>
      <h2
        className={`bm-fade d1${vis ? " in" : ""}`}
        style={{ fontSize: "clamp(26px,3.8vw,50px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: -1.2, color: "#fff", marginBottom: sub ? 14 : 0 }}
      >
        {heading}
      </h2>
      {sub && (
        <p
          className={`bm-fade d2${vis ? " in" : ""}`}
          style={{ fontSize: "clamp(14px,1.35vw,16.5px)", color: MT, lineHeight: 1.74, maxWidth: center ? 540 : 460, margin: center ? "0 auto" : "0" }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("Home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav
        className={`bm-nav${scrolled ? " scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="bm-nav-inner">
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 34, height: 34, background: "#FF2B2B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 15, flexShrink: 0 }}>B</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 14, letterSpacing: ".8px", lineHeight: 1 }}>BESTMARK</div>
              <div style={{ color: "#FF2B2B", fontWeight: 700, fontSize: 8.5, letterSpacing: "3.5px", marginTop: 1 }}>DESIGNERS</div>
            </div>
          </a>

          {/* Desktop nav */}
          <ul className="bm-nav-links" style={{ listStyle: "none" }}>
            {NAV_LINKS.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setActive(l)} style={{ color: active === l ? "#fff" : undefined, fontWeight: active === l ? 600 : undefined }}>
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <button className="btn-r bm-nav-cta" aria-label="Get a free quote" style={{ fontSize: 13, padding: "10px 22px" }}>
            Get Free Quote <ArrowRight size={13} />
          </button>

          <button className="bm-hamburger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`bm-mobile-menu${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Navigation">
        <button className="bm-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
        <div style={{ position: "absolute", top: 24, left: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, background: "#FF2B2B", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 13 }}>B</div>
          <span style={{ fontWeight: 800, fontSize: 13, letterSpacing: ".8px" }}>BESTMARK</span>
        </div>
        {NAV_LINKS.map((l, i) => (
          <a
            key={l}
            href="#"
            onClick={() => { setActive(l); setOpen(false); }}
            style={{
              animationDelay: `${i * 0.06}s`,
              color: active === l ? "#FF2B2B" : undefined,
              fontWeight: active === l ? 900 : undefined,
            }}
          >
            {l}
          </a>
        ))}
        <div style={{ marginTop: 24 }}>
          <button className="btn-r" style={{ fontSize: 14, padding: "13px 28px" }} onClick={() => setOpen(false)}>
            Get Free Quote <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────
function Hero() {
  const [ref, vis] = useInView(0.05);
  return (
    <section className="hero" aria-label="Hero" ref={ref}>
      <div className="hero-grid" />
      {/* Floating orbs */}
      <div style={{ position: "absolute", top: "18%", right: "8%", width: 56, height: 56, border: "1.5px solid rgba(255,43,43,.22)", borderRadius: 12, transform: "rotate(22deg)", animation: "bm-float 5.5s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "24%", right: "22%", width: 36, height: 36, background: "rgba(255,43,43,.12)", borderRadius: "50%", animation: "bm-float 7s ease-in-out infinite", pointerEvents: "none", animationDelay: "1s" }} />
      <div style={{ position: "absolute", top: "55%", left: "3%", width: 18, height: 18, background: "#FF2B2B", borderRadius: "50%", opacity: .3, animation: "bm-float 6s ease-in-out infinite", pointerEvents: "none", animationDelay: "2s" }} />

      <div className="hero-inner">
        {/* LEFT */}
        <div>
          <div className={`bm-fade${vis ? " in" : ""}`} style={{ marginBottom: 22 }}><Pill>Nairobi's Premium Design Studio</Pill></div>

          <h1 className={`hero-h1 bm-fade d1${vis ? " in" : ""}`}>
            Transforming{" "}
            <span className="ideas">Ideas</span>
            <br />Into Powerful<br />Brands
          </h1>

          <p className={`hero-sub bm-fade d2${vis ? " in" : ""}`}>
            We help businesses stand out through professional branding, printing, 3D signage,
            packaging, promotional merchandise, and modern web design.
          </p>

          <div className={`hero-btns bm-fade d3${vis ? " in" : ""}`}>
            <button className="btn-r lg">Get Free Quote <ArrowRight size={15} /></button>
            <button className="btn-g lg">Explore Our Work <ChevronRight size={15} /></button>
          </div>

          <div className={`hero-trust bm-fade d4${vis ? " in" : ""}`}>
            {[
              { Icon: CheckCircle, stat: "100+ Projects", sub: "Delivered" },
              { Icon: Zap,         stat: "Fast Turnaround", sub: "Time" },
              { Icon: Award,       stat: "Quality", sub: "Guaranteed" },
            ].map(t => (
              <div className="trust-item" key={t.stat}>
                <t.Icon className="trust-icon" size={17} />
                <div>
                  <span>{t.stat}</span>
                  <span className="trust-sub">{t.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — collage */}
        <div className={`bm-right${vis ? " in" : ""}`} style={{ position: "relative" }}>
          <div className="hero-collage">
            {COLLAGE_IMGS.map((img, i) => (
              <div key={i} className={`hc-item${img.cls ? " " + img.cls : ""}`}>
                <img src={img.src} alt={img.alt} loading={i === 0 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
          {/* Floating badge */}
          <div className="hero-badge">
            <div>
              <div className="badge-stars">{[...Array(5)].map((_, i) => <Star key={i} size={9} fill="#FF2B2B" color="#FF2B2B" />)}</div>
              <div className="badge-num">100+</div>
            </div>
            <div className="badge-txt">Brands<br />Built</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TICKER ───────────────────────────────────────────────────
function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker-track">
        {items.map((item, i) => (
          <div className="ticker-item" key={i}>
            <span className="ticker-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SERVICE CARD ─────────────────────────────────────────────
function SvcCard({ svc, delay, vis }) {
  const [hov, setHov] = useState(false);
  const isLg = svc.large;
  return (
    <div
      className={`svc-card bm-scl d${delay}${vis ? " in" : ""} ${svc.gridClass}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      role="article"
      tabIndex={0}
      aria-label={svc.label}
    >
      <div
        className="svc-bg"
        style={{
          backgroundImage: `url(${svc.img})`,
          transform: hov ? "scale(1.07)" : "scale(1)",
        }}
      />
      <div className={isLg ? "svc-ov-l" : "svc-ov-b"} />
      {svc.tag && (
        <div className="svc-badge" style={svc.tagDark ? { background: S1, color: R, border: `1px solid rgba(255,43,43,.4)` } : {}}>
          {svc.tag}
        </div>
      )}
      <div className="svc-body">
        <div className="svc-ibox"><svc.Icon size={19} color={R} strokeWidth={1.6} /></div>
        <div className="svc-cat">{svc.cat}</div>
        <div className="svc-name">{svc.label}</div>
        {svc.desc && <p className="svc-desc">{svc.desc}</p>}
        {svc.items && (
          <ul className="svc-list">
            {svc.items.map(it => <li className="svc-li" key={it}>{it}</li>)}
          </ul>
        )}
        {isLg && (
          <button className="btn-r sm" style={{ alignSelf: "flex-start" }}>
            Learn More <ArrowRight size={12} />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────
function Services() {
  const [ref, vis] = useInView(0.05);
  return (
    <section className="sec" ref={ref} id="services" aria-label="Services" style={{ background: S1, borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <SectionHeader
            pill="What We Do"
            heading={<>Eight Ways We<br />Make You Unforgettable</>}
            sub="One studio, every discipline — everything your brand needs to dominate."
            vis={vis}
          />
          <div className={`bm-fade d3${vis ? " in" : ""}`}>
            <button className="btn-r">See All Services <ArrowRight size={14} /></button>
          </div>
        </div>

        <div className="bento r100">
          <SvcCard svc={SERVICES[0]} delay={1} vis={vis} />
          <SvcCard svc={SERVICES[2]} delay={2} vis={vis} />
          <SvcCard svc={SERVICES[3]} delay={3} vis={vis} />
          <SvcCard svc={SERVICES[1]} delay={2} vis={vis} />
          <SvcCard svc={SERVICES[4]} delay={3} vis={vis} />
          <SvcCard svc={SERVICES[5]} delay={2} vis={vis} />
          <SvcCard svc={SERVICES[6]} delay={3} vis={vis} />
          <SvcCard svc={SERVICES[7]} delay={4} vis={vis} />
          {/* Accent stat card */}
          <div
            className={`svc-card bm-scl d5${vis ? " in" : ""} c3 r2`}
            style={{ background: "linear-gradient(135deg,#2a0606 0%,#1a1a1a 100%)", borderColor: "rgba(255,43,43,.28)", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(18px,2vw,26px)" }}
          >
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 60%,rgba(255,43,43,.16) 0%,transparent 62%)", pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <Award size={20} color={R} strokeWidth={1.5} />
              <div>
                <div style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 900, color: "#fff", lineHeight: 1, letterSpacing: -1.2 }}>98%</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.45)", marginTop: 4, fontWeight: 500 }}>Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PORTFOLIO CARD ───────────────────────────────────────────
function PortCard({ item, index, vis }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`port-card bm-scl d${Math.min(index + 1, 6)}${vis ? " in" : ""} c4 ${item.tall ? "r4" : "r2"}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      role="article"
      aria-label={item.title}
    >
      <img className="p-img" src={item.src} alt={item.title} loading="lazy"
        style={{ transform: hov ? "scale(1.08)" : "scale(1)" }}
      />
      <div className="port-ov" style={{ background: hov ? "rgba(10,10,10,.85)" : undefined }}>
        <div className="port-cat">{item.cat}</div>
        <div className="port-title" style={{ marginBottom: hov ? 12 : 0 }}>{item.title}</div>
        <div className="port-btn" style={{ opacity: hov ? 1 : 0, transform: hov ? "translateY(0)" : "translateY(6px)" }}>
          <button className="btn-g" style={{ fontSize: 11.5, padding: "7px 14px" }}>View Project <ExternalLink size={11} /></button>
        </div>
      </div>
    </div>
  );
}

// ─── PORTFOLIO ────────────────────────────────────────────────
function Portfolio() {
  const [ref, vis] = useInView(0.06);
  return (
    <section className="sec" ref={ref} id="portfolio" aria-label="Portfolio">
      <div className="sec-inner">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <SectionHeader
            pill="Featured Work"
            heading={<>Projects We're<br /><em style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", color: R }}>Proud Of</em></>}
            vis={vis}
          />
          <div className={`bm-fade d3${vis ? " in" : ""}`}>
            <button className="btn-g">View All Projects <ChevronRight size={14} /></button>
          </div>
        </div>
        <div className="bento r130">
          {PORTFOLIO.map((item, i) => (
            <PortCard key={item.title} item={item} index={i} vis={vis} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────
function Stats() {
  const [ref, vis] = useInView(0.1);
  return (
    <div ref={ref} style={{ background: S1, borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div
              key={s.l}
              className={`stat-item bm-fade d${i + 1}${vis ? " in" : ""}`}
            >
              <div className="stat-n">
                <span className="stat-accent">{s.n}</span>
                <span style={{ color: R }}>{s.suffix}</span>
              </div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROCESS ──────────────────────────────────────────────────
function Process() {
  const [ref, vis] = useInView(0.08);
  return (
    <section className="sec" ref={ref} id="process" aria-label="Our process" style={{ background: BG }}>
      <div className="sec-inner">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <SectionHeader
            pill="How We Work"
            heading="From Brief to Brand"
            sub="Four clear steps, zero guesswork — just a result you'll be proud of."
            center
            vis={vis}
          />
        </div>
        <div className="proc-grid">
          {PROCESS.map((step, i) => (
            <div
              key={step.n}
              className={`proc-card bm-scl d${i + 1}${vis ? " in" : ""}`}
              style={step.red ? { background: "linear-gradient(135deg,#1e0505 0%,#141414 100%)", borderColor: "rgba(255,43,43,.24)" } : {}}
            >
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 16%,rgba(255,43,43,.07) 0%,transparent 55%)", pointerEvents: "none" }} />
              <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span className="proc-num">{step.n}</span>
                  <div className="proc-icon"><step.Icon size={17} color={R} strokeWidth={1.6} /></div>
                </div>
                <div>
                  <div className="proc-title">{step.title}</div>
                  <p className="proc-desc">{step.desc}</p>
                </div>
                {step.red && <button className="btn-r sm" style={{ alignSelf: "flex-start" }}>Get Started <ArrowRight size={12} /></button>}
              </div>
              {i < PROCESS.length - 1 && <div className="proc-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────
function Testimonials() {
  const [ref, vis] = useInView(0.08);
  const [idx, setIdx]   = useState(0);
  const perPage         = 3;
  const maxIdx          = Math.ceil(TSTS_DATA.length / perPage) - 1;

  const prev = useCallback(() => setIdx(i => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIdx(i => Math.min(maxIdx, i + 1)), [maxIdx]);

  return (
    <section className="sec" ref={ref} aria-label="Testimonials" style={{ background: S1, borderTop: `1px solid ${BD}` }}>
      <div className="sec-inner">
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <SectionHeader
            pill="Client Stories"
            heading="Trusted Across Kenya"
            sub="Don't take our word for it — here's what our clients say."
            center
            vis={vis}
          />
        </div>
        <div style={{ overflow: "hidden" }}>
          <div
            className="tst-track"
            style={{ transform: `translateX(calc(-${idx * 100}% - ${idx * 16}px))` }}
          >
            {TSTS_DATA.map(t => (
              <div className="tst-card" key={t.name}>
                <Quote size={22} color={R} style={{ opacity: .6 }} />
                <div className="tst-stars">
                  {[...Array(5)].map((_, si) => <Star key={si} size={12} fill={R} color={R} />)}
                </div>
                <p className="tst-review">"{t.review}"</p>
                <div className="tst-author">
                  <img className="tst-avatar" src={t.av} alt={t.name} loading="lazy" />
                  <div>
                    <div className="tst-name">{t.name}</div>
                    <div className="tst-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 28 }}>
          <button className="tst-btn" onClick={prev} aria-label="Previous" disabled={idx === 0} style={{ opacity: idx === 0 ? .4 : 1 }}>
            <ChevronLeft size={18} />
          </button>
          <div className="tst-dots">
            {[...Array(maxIdx + 1)].map((_, di) => (
              <button
                key={di}
                className={`tst-dot${idx === di ? " active" : ""}`}
                onClick={() => setIdx(di)}
                aria-label={`Go to slide ${di + 1}`}
              />
            ))}
          </div>
          <button className="tst-btn" onClick={next} aria-label="Next" disabled={idx === maxIdx} style={{ opacity: idx === maxIdx ? .4 : 1 }}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}



// ─── FOOTER ───────────────────────────────────────────────────
// function Footer() {
//   const [email, setEmail] = useState("");
//   return (
//     <footer className="footer" role="contentinfo">
//       <div className="footer-grid">
//         {/* Brand col */}
//         <div>
//           <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
//             <div className="footer-logo-mark">B</div>
//             <div>
//               <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: ".8px" }}>BESTMARK</div>
//               <div style={{ color: R, fontSize: 8.5, fontWeight: 700, letterSpacing: "3.5px" }}>DESIGNERS</div>
//             </div>
//           </div>
//           <p style={{ fontSize: 13.5, color: MT, lineHeight: 1.75, maxWidth: 280, marginBottom: 18 }}>
//             Nairobi's premium creative studio. We turn bold ideas into brands that demand attention.
//           </p>
//           <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
//             {[
//               { Icon: Phone,  val: "0794 437 498",               href: "tel:0794437498" },
//               { Icon: Mail,   val: "bestmarkdesigner@gmail.com", href: "mailto:bestmarkdesigner@gmail.com" },
//               { Icon: Mail,   val: "info@bestmarkdesigner.com",  href: "mailto:info@bestmarkdesigner.com" },
//               { Icon: MapPin, val: "Nairobi, Kenya",             href: "#" },
//             ].map(c => (
//               <a key={c.val} href={c.href} style={{ display: "flex", alignItems: "center", gap: 8, color: MT, fontSize: 13, transition: "color .2s" }}
//                 onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
//                 onMouseLeave={e => (e.currentTarget.style.color = MT)}
//               >
//                 <c.Icon size={13} color={R} />{c.val}
//               </a>
//             ))}
//           </div>
//           <div className="footer-social">
//             {[Instagram, Twitter, Facebook, Linkedin, Youtube].map((Ic, i) => (
//               <a key={i} href="#" className="footer-soc-btn" aria-label={["Instagram","Twitter","Facebook","LinkedIn","YouTube"][i]}>
//                 <Ic size={15} />
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Services col */}
//         <div>
//           <div className="footer-h">Services</div>
//           {FOOTER_SERVICES.map(s => <a key={s} href="#" className="footer-link">{s}</a>)}
//         </div>

//         {/* Links col */}
//         <div>
//           <div className="footer-h">Company</div>
//           {FOOTER_LINKS.map(l => <a key={l} href="#" className="footer-link">{l}</a>)}
//         </div>

//         {/* Newsletter col */}
//         <div>
//           <div className="footer-h">Stay Updated</div>
//           <p style={{ fontSize: 13, color: MT, lineHeight: 1.7, marginBottom: 14 }}>
//             Get tips on branding, design trends, and exclusive offers from our studio.
//           </p>
//           <div className="newsletter-form">
//             <input
//               className="newsletter-input"
//               type="email"
//               placeholder="Your email address"
//               value={email}
//               onChange={e => setEmail(e.target.value)}
//               aria-label="Email address for newsletter"
//             />
//             <button
//               className="btn-r"
//               style={{ padding: "10px 14px", borderRadius: 7 }}
//               aria-label="Subscribe to newsletter"
//             >
//               <Send size={14} />
//             </button>
//           </div>
//           <p style={{ fontSize: 11.5, color: "rgba(255,255,255,.28)", marginTop: 10 }}>
//             No spam. Unsubscribe anytime.
//           </p>
//           {/* Process pills */}
//           <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 22 }}>
//             {["Design","Print","Sign","Brand","Web"].map(t => (
//               <span key={t} style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,.4)", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", padding: "4px 10px", borderRadius: 6, letterSpacing: ".3px" }}>{t}</span>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="footer-bottom">
//         <span style={{ fontSize: 12, color: "rgba(255,255,255,.28)" }}>© 2025 Bestmark Designers. All rights reserved.</span>
//         <div style={{ display: "flex", gap: 20 }}>
//           {["Privacy Policy","Terms of Service","Cookie Policy"].map(l => (
//             <a key={l} href="#" style={{ fontSize: 12, color: "rgba(255,255,255,.3)", transition: "color .2s" }}
//               onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
//               onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,.3)")}
//             >{l}</a>
//           ))}
//         </div>
//       </div>
//     </footer>
//   );
// }

// ─── ROOT ─────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a
        href="#main"
        style={{ position: "absolute", left: -9999, top: 0, zIndex: 9999, background: R, color: "#fff", padding: "8px 16px", fontWeight: 700, fontSize: 14 }}
      >
        Skip to main content
      </a>
    
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <Portfolio />
        <Stats />
        <Process />
        <Testimonials />
        
      </main>
      {/* <Footer /> */}
    </>
  );
}