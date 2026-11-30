"use client";

import { profile } from "@/content/profile";
import { useZonedTime } from "@/lib/hooks";

export function LocalTime() {
  const time = useZonedTime(profile.timeZone);
  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
