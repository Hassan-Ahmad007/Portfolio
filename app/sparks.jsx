"use client";
import { useEffect } from "react";

const colors = ["#2747d9", "#ffc531", "#8b5cf6", "#06b6d4"];

export default function Sparks() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0, start;

    const spark = (x, y, size, dx, dy, time, ring) => {
      const el = document.createElement("span");
      const color = colors[Math.floor(Math.random() * colors.length)];
      el.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;pointer-events:none;z-index:8;` +
        (ring ? `border:3px solid ${color}` : `background:${color};box-shadow:0 0 10px ${color}`);
      document.body.appendChild(el);
      el.animate(
        [{ opacity: 1, transform: "translate(0,0) scale(1)" },
         { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(${ring ? 6 : 0})` }],
        { duration: time, easing: "ease-out" }
      ).onfinish = () => el.remove();
    };

    const move = e => {
      if (e.pointerType !== "mouse" || e.timeStamp - last < 40) return;
      last = e.timeStamp;
      spark(e.clientX, e.clientY, 7, Math.random() * 30 - 15, Math.random() * 30, 600);
    };
    const down = e => { start = [e.clientX, e.clientY]; };
    const up = e => {
      if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 10) return;
      spark(e.clientX, e.clientY, 20, 0, 0, 600, true);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        spark(e.clientX, e.clientY, 9, Math.cos(a) * 60, Math.sin(a) * 60, 700);
      }
    };

    addEventListener("pointermove", move);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
    };
  }, []);

  return <style>{`
    body .ring{border:0;background:none;mask:none;-webkit-mask:none;border-radius:50%}
    body .ring::before{content:"";position:absolute;inset:0;border-radius:50%;
      background:conic-gradient(#2747d9,#8b5cf6,#06b6d4,#ffc531,#2747d9);
      -webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 3px),#000 calc(100% - 2px));
      mask:radial-gradient(farthest-side,#0000 calc(100% - 3px),#000 calc(100% - 2px));
      animation:spin 1.5s linear infinite}
    body .ring.big{background:#8b5cf626}
    body .dot{border-radius:50%;background:#ffc531;box-shadow:0 0 12px 4px #ffc53199}
    @keyframes spin{to{rotate:360deg}}
  `}</style>;
}