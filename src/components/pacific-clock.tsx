"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const pacificTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "numeric",
  minute: "2-digit",
});

export default function PacificClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(pacificTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      className="nav-clock"
      aria-label={time ? `${time} Pacific time` : "Pacific time"}
    >
      <Clock size={12} aria-hidden="true" />
      <span>{time || "–:––"} PT</span>
    </span>
  );
}
