"use client";

import { useEffect, useState } from "react";

// Live light based on Nigerian time: Monday to Saturday, 9am to 5pm.
export default function OpenNow() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const check = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      const get = (type) => parts.find((p) => p.type === type).value;
      const hour = Number(get("hour"));
      setOpen(get("weekday") !== "Sun" && hour >= 9 && hour < 17);
    };
    const first = setTimeout(check, 0);
    const timer = setInterval(check, 60000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  if (open === null) return null;
  return <p className={open ? "open-now is-open" : "open-now"}>{open ? "Open now" : "Closed now"} · Nigerian time</p>;
}
