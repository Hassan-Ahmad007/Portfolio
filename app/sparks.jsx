"use client";
import { useEffect } from "react";

const arrow = (fill, edge) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Cpath d='M3 2l21 10-9 3-4 9z' fill='%23${fill}' stroke='%23${edge}' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E") 3 2`;

export default function Sparks() {
  // Ripple when someone taps or clicks
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tap = e => {
      const el = document.createElement("span");
      el.style.cssText = `position:fixed;left:${e.clientX - 15}px;top:${e.clientY - 15}px;width:30px;height:30px;border-radius:50%;border:3px solid #2747d9;box-shadow:0 0 0 2px #ffc531;pointer-events:none;z-index:8`;
      document.body.appendChild(el);
      el.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(2.5)", opacity: 0 }], 500).onfinish = () => el.remove();
    };
    addEventListener("click", tap);
    return () => removeEventListener("click", tap);
  }, []);

  return <style>{`
    .dot,.ring{display:none!important}
    body,body.cursor{cursor:${arrow("14213d", "ffc531")},auto!important}
    body a,body button{cursor:${arrow("ffc531", "14213d")},pointer!important}
    body input,body textarea{cursor:text!important}

    body .topnav .brand b{background:#14213d;color:#ffc531}
    body .topnav .menu a:hover{color:#14213d;background:#ffc53133}
    body .topnav .menu a.on{color:#14213d}
    body .topnav .menu a::after{background:#ffc531}
    @media(max-width:900px){
      body .topnav .menu a,body .topnav .menu a:hover{color:#fff}
      body .topnav .menu a.on{color:#ffc531}
    }
    body .focus>div:hover,body .stats>div:hover,body .tiles>div:hover,body article:hover{
      background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#2747d9,#14213d,#ffc531) border-box}
  `}</style>;
}