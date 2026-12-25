"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { company } from "@/lib/company";
import still from "@/public/images/logo-3d-full.png";

/*
  A large 3D logo that turns gently and follows the mouse or finger.
  A still picture shows instead until 3D is ready, or if motion is reduced.
*/
export default function Logo3D() {
  const box = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop;
    let gone = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("@/lib/logoScene")
          .then(({ startLogo }) => {
            if (gone) return;
            stop = startLogo(box.current);
            setLive(true);
          })
          .catch(() => {}); // no 3D support: keep the still picture
      },
      { rootMargin: "500px" }
    );
    near.observe(box.current);
    return () => {
      gone = true;
      near.disconnect();
      stop?.();
    };
  }, []);

  return (
    <div ref={box} className={live ? "logo3d is-live" : "logo3d"}>
      <Image src={still} alt={`${company.name} logo: ${company.slogan}`} sizes="(min-width: 800px) 640px, 92vw" />
    </div>
  );
}
