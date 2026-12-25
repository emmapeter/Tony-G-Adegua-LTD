"use client";

import { useEffect, useRef, useState } from "react";
import { stages } from "@/lib/content";
import QuoteLink from "./QuoteLink";

/*
  The 3D product scene. Without JavaScript, without 3D support, or with reduced
  motion switched on, it shows as a simple list of cards instead.
*/
export default function Forge() {
  const section = useRef(null);
  const canvas = useRef(null);
  const position = useRef(0);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!document.createElement("canvas").getContext("webgl2")) return;
    const frame = requestAnimationFrame(() => {
      setLive(true);
      // The page just got taller, so return to a linked section such as /#contact.
      if (window.location.hash) {
        setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 80);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!live) return;
    const onScroll = () => {
      const box = section.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      position.current = progress * (stages.length - 1);
      setActive(Math.round(position.current));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Load the 3D library only when the visitor gets close.
    let stop;
    let gone = false;
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        import("@/lib/granules").then(({ startGranules }) => {
          if (!gone) stop = startGranules(canvas.current, stages.map((s) => s.shape), () => position.current);
        });
      },
      { rootMargin: "600px" }
    );
    loader.observe(section.current);

    return () => {
      gone = true;
      stop?.();
      loader.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [live]);

  function goTo(index) {
    const top = section.current.offsetTop;
    const travel = section.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * index) / (stages.length - 1), behavior: "smooth" });
  }

  return (
    <section
      ref={section}
      id="products"
      className={live ? "forge is-live" : "forge"}
      style={{ "--stages": stages.length }}
      aria-labelledby="products-title"
    >
      <div className="forge-screen">
        <h2 id="products-title" className="kicker wrap">Our products, forged from pellets</h2>
        {live && <canvas ref={canvas} className="forge-canvas" aria-hidden="true" />}
        <ul className="forge-panels wrap">
          {stages.map((stage, i) => (
            <li key={stage.shape} className={i === active ? "panel is-active" : "panel"} inert={live && i !== active}>
              <p className="tag">{stage.tag}</p>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
              {stage.product && <QuoteLink product={stage.product} />}
            </li>
          ))}
        </ul>
        {live && (
          <div className="dots" role="group" aria-label="Choose a product">
            {stages.map((stage, i) => (
              <button key={stage.shape} type="button" aria-current={i === active ? "step" : undefined} onClick={() => goTo(i)}>
                <span>{stage.product || stage.tag}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
