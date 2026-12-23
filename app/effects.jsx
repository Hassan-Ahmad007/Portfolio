"use client";
import { useEffect, useRef, useState } from "react";

export function Effects() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    const move = e => {
      const t = `translate(${e.clientX}px, ${e.clientY}px)`;
      dot.current.style.transform = t; ring.current.style.transform = t;
      ring.current.classList.toggle("big", !!e.target.closest("a,button"));
      document.body.classList.add("cursor");
    };
    if (matchMedia("(pointer: fine)").matches) addEventListener("pointermove", move);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove("hide"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -60px" });
    document.querySelectorAll("section, footer").forEach(el => { el.classList.add("reveal", "hide"); io.observe(el); });
    return () => { removeEventListener("pointermove", move); io.disconnect(); };
  }, []);
  return <><div className="progress" /><div ref={dot} className="dot" /><div ref={ring} className="ring" /></>;
}

export function Network() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, id, m = { x: -999, y: -999 };
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    size();
    const pts = Array.from({ length: innerWidth < 700 ? 30 : 70 }, () =>
      ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() - .5, b: Math.random() - .5 }));
    const draw = () => {
      g.clearRect(0, 0, w, h); g.fillStyle = g.strokeStyle = "#2747d9";
      pts.forEach((p, i) => {
        p.x = (p.x + p.a * .6 + w) % w; p.y = (p.y + p.b * .6 + h) % h;
        g.globalAlpha = .5; g.beginPath(); g.arc(p.x, p.y, 2.5, 0, 7); g.fill();
        [...pts.slice(i + 1), m].forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { g.globalAlpha = (1 - d / 130) * .4; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
        });
      });
      if (!still) id = requestAnimationFrame(draw);
    };
    const move = e => { const r = c.getBoundingClientRect(); m = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    addEventListener("resize", size); addEventListener("pointermove", move); draw();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="net" aria-hidden="true" />;
}

export function Count({ to, suffix = "", decimals = 0 }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id, start;
    const step = t => { start ??= t; const k = Math.min((t - start) / 1500, 1); setV(to * k); if (k < 1) id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return <>{v.toFixed(decimals)}{suffix}</>;
}

// Tries each source in turn, then shows the fallback
export function Img({ sources, alt, fallback }) {
  const [i, setI] = useState(0);
  if (i >= sources.length) return fallback;
  return <img key={i} src={sources[i]} alt={alt} onError={() => setI(i + 1)}
    ref={el => { if (el?.complete && !el.naturalWidth) setI(i + 1); }} />;
}