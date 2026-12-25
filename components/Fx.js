"use client";

import { useEffect } from "react";

/*
  All page-wide motion in one place. Add these to any element:
    className="reveal"   flies in when scrolled to
    data-tilt            tilts in 3D towards the mouse
    data-magnetic        leans towards the mouse (buttons)
    data-count="13"      counts up to the number
  Nothing runs for people who ask their device to reduce motion.
*/
export default function Fx() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("reveal-wait");
        reveal.unobserve(entry.target);
      });
    });
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal-wait");
        reveal.observe(el);
      }
    });

    const timers = [];
    const counter = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        counter.unobserve(target);
        const end = Number(target.dataset.count);
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / 1600);
          target.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
          if (t < 1) timers.push(requestAnimationFrame(step));
        };
        timers.push(requestAnimationFrame(step));
      });
    });
    document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

    // Scroll position drives the progress bar, tickers and production line.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--scroll", max > 0 ? window.scrollY / max : 0);
        root.style.setProperty("--y", window.scrollY);
        const line = document.querySelector(".line");
        if (line) {
          const box = line.getBoundingClientRect();
          const done = (window.innerHeight * 0.65 - box.top) / box.height;
          line.style.setProperty("--done", Math.min(1, Math.max(0, done)));
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mouse effects, only where there is a real mouse.
    let hovered = null;
    const reset = (el) => ["--rx", "--ry", "--tx", "--ty"].forEach((p) => el.style.removeProperty(p));
    const onMove = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
      root.style.setProperty("--px", e.clientX / window.innerWidth - 0.5);
      root.style.setProperty("--py", e.clientY / window.innerHeight - 0.5);
      const el = e.target.closest?.("[data-tilt], [data-magnetic]") || null;
      if (hovered && hovered !== el) reset(hovered);
      hovered = el;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      if (el.hasAttribute("data-tilt")) {
        el.style.setProperty("--rx", `${-y * 12}deg`);
        el.style.setProperty("--ry", `${x * 14}deg`);
        el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      } else {
        el.style.setProperty("--tx", `${x * 12}px`);
        el.style.setProperty("--ty", `${y * 10}px`);
      }
    };
    const mouse = window.matchMedia("(pointer: fine)").matches;
    if (mouse) {
      root.classList.add("has-mouse");
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      reveal.disconnect();
      counter.disconnect();
      timers.forEach(cancelAnimationFrame);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      root.classList.remove("has-mouse");
      document.querySelectorAll(".reveal-wait").forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
    </>
  );
}
