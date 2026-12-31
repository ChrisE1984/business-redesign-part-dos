"use client";

import { useEffect, useState } from "react";

const storeHours = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getStoreDay() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "America/Los_Angeles",
  }).format(new Date());
}

export function StoreHours() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const updateToday = () => setToday(getStoreDay());
    updateToday();
    const intervalId = window.setInterval(updateToday, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <ul className="hours-list">
      {storeHours.map((day) => {
        const isToday = day === today;
        return (
          <li key={day}>
            <span className={`hours-day${isToday ? " is-today" : ""}`} aria-current={isToday ? "date" : undefined}>
              {day}
              {isToday && <span className="hours-today-label">Today</span>}
            </span>
            <span>11 AM – 7 PM</span>
          </li>
        );
      })}
    </ul>
  );
}
