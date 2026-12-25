"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company } from "@/lib/company";
import { nav } from "@/lib/content";
import symbol from "@/public/images/logo-3d-symbol.png";
import name from "@/public/images/logo-3d-name.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hover, setHover] = useState("");
  const [small, setSmall] = useState(false);
  const links = useRef(null);
  const button = useRef(null);
  const close = () => setOpen(false);

  // Shrink the header after the visitor starts scrolling.
  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is in the middle of the screen?
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Slide the highlight under the hovered link, or the current section's link.
  useEffect(() => {
    const place = () => {
      const box = links.current;
      const target = box.querySelector(`[data-href="${hover || active}"]`);
      box.style.setProperty("--show", target ? 1 : 0);
      if (!target) return;
      box.style.setProperty("--left", `${target.offsetLeft}px`);
      box.style.setProperty("--width", `${target.offsetWidth}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [hover, active]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        button.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1181px)");
    const onWide = () => wide.matches && close();
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`header${small ? " is-small" : ""}${open ? " is-open" : ""}`}>
      <Link className="brand" href="/#top" onClick={close}>
        <Image className="brand-symbol" src={symbol} alt="" priority sizes="120px" />
        <span className="brand-name">
          <Image src={name} alt={`${company.name} logo`} priority sizes="220px" />
        </span>
      </Link>

      <button ref={button} type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <i aria-hidden="true" />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <nav id="main-nav" className="nav" aria-label="Main">
        <div ref={links} className="nav-links" onMouseLeave={() => setHover("")}>
          <span className="nav-pill" aria-hidden="true" />
          {nav.map((item, i) => (
            <a
              key={item.href}
              data-href={item.href}
              style={{ "--i": i }}
              href={`/${item.href}`}
              aria-current={active === item.href ? "location" : undefined}
              onMouseEnter={() => setHover(item.href)}
              onFocus={() => setHover(item.href)}
              onBlur={() => setHover("")}
              onClick={close}
            >
              <span className="roll">
                <span>{item.label}</span>
                <span aria-hidden="true">{item.label}</span>
              </span>
            </a>
          ))}
        </div>
        <Link className="cta" href="/#contact" onClick={close} data-magnetic>
          <span>Request a Quote</span>
          <b aria-hidden="true">→</b>
        </Link>
      </nav>
    </header>
  );
}
