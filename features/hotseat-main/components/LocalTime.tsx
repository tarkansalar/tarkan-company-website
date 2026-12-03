"use client";

import { useEffect, useState } from "react";
import { HOTSEAT_EVENT_ISO } from "@/lib/constants";

/**
 * "That's <time> your time", computed in the visitor's browser time zone from
 * HOTSEAT_EVENT_ISO. Renders nothing on the server or with JS disabled.
 */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLabel(
        new Intl.DateTimeFormat("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
        }).format(new Date(HOTSEAT_EVENT_ISO))
      );
    } catch {
      setLabel(null);
    }
  }, []);

  if (!label) return null;
  return <p className={className}>That&apos;s {label} your time</p>;
}
