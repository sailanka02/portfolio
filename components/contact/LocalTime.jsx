"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const format = (date) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: site.timeZone,
    timeZoneName: "short",
  }).format(date);

export default function LocalTime() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const tick = () => setTime(format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
