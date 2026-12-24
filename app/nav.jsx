"use client";
import { useEffect, useState } from "react";
import { me } from "./data";

const links = ["About", "Skills", "Projects", "Hackathons", "Education", "Activities", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // Highlight the section currently on screen
    const scroll = () => {
      let current = "";
      links.forEach(l => {
        const el = document.getElementById(l.toLowerCase());
        if (el && el.getBoundingClientRect().top < 200) current = l;
      });
      if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "Contact";
      setActive(current);
    };
    const key = e => e.key === "Escape" && setOpen(false);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("keydown", key);
    scroll();
    return () => { removeEventListener("scroll", scroll); removeEventListener("keydown", key); };
  }, []);

  return (
    <nav className={`topnav ${open ? "open" : ""}`}>
      <a href="#" className="brand" onClick={() => setOpen(false)}><b>HA</b>{me.name}</a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <div className="menu">
        {links.map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className={active === l ? "on" : ""}
          style={{ "--i": i }} onClick={() => setOpen(false)}>{l}</a>)}
      </div>
      <style>{`
        nav.topnav{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:1rem;
          padding:.8rem max(1.25rem,calc(50% - 34rem));background:#f3f6f8d9;backdrop-filter:blur(12px);box-shadow:0 6px 24px #14213d12}
        .topnav .brand{display:flex;align-items:center;gap:.6rem;font-weight:700;color:var(--ink);text-decoration:none}
        .topnav .brand b{display:grid;place-items:center;width:2.3rem;height:2.3rem;border-radius:.7rem;color:#fff;
          background:linear-gradient(135deg,#2747d9,#8b5cf6);transition:rotate .4s}
        .topnav .brand:hover b{rotate:360deg}
        .topnav .menu{display:flex;gap:.3rem}
        .topnav .menu a{position:relative;padding:.4rem .7rem;border-radius:2rem;color:var(--ink);text-decoration:none;transition:color .2s,translate .2s,background .2s}
        .topnav .menu a::after{content:"";position:absolute;left:.7rem;right:.7rem;bottom:.1rem;height:3px;border-radius:3px;
          background:linear-gradient(90deg,#2747d9,#8b5cf6,#ffc531);transform:scaleX(0);transform-origin:left;transition:transform .3s}
        .topnav .menu a:hover{color:#2747d9;translate:0 -2px;background:#2747d914}
        .topnav .menu a:hover::after,.topnav .menu a.on::after{transform:scaleX(1)}
        .topnav .menu a.on{color:#2747d9;font-weight:600}
        .topnav .burger{display:none;width:2.8rem;height:2.8rem;padding:0;border:0;border-radius:.8rem;background:var(--ink);position:relative}
        .topnav .burger i{position:absolute;left:.7rem;right:.7rem;height:2px;background:#fff;transition:.3s}
        .topnav .burger i:nth-child(1){top:.9rem}.topnav .burger i:nth-child(2){top:1.35rem}.topnav .burger i:nth-child(3){top:1.8rem}
        .topnav.open .burger i:nth-child(1){top:1.35rem;rotate:45deg}
        .topnav.open .burger i:nth-child(2){opacity:0}
        .topnav.open .burger i:nth-child(3){top:1.35rem;rotate:-45deg}
        @media(max-width:900px){
          html{scroll-padding-top:5rem}
          .topnav .burger{display:block}
          .topnav .menu{position:absolute;top:100%;left:.75rem;right:.75rem;flex-direction:column;padding:.75rem;margin-top:.5rem;
            background:#14213d;border-radius:1.2rem;box-shadow:0 20px 50px #14213d55;max-height:75vh;overflow-y:auto;
            visibility:hidden;opacity:0;translate:0 -12px;transition:.3s}
          .topnav.open .menu{visibility:visible;opacity:1;translate:0 0}
          .topnav .menu a{color:#fff;padding:.8rem 1rem;border-radius:.8rem;opacity:0;translate:-20px 0;transition:.3s}
          .topnav.open .menu a{opacity:1;translate:0 0;transition-delay:calc(var(--i) * 45ms)}
          .topnav .menu a.on{color:#ffc531;background:#ffffff14}
          .topnav .menu a::after{display:none}
        }
      `}</style>
    </nav>
  );
}