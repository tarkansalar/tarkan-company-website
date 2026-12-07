"use client";

import { useEffect, useState } from "react";
import {
  WEBINAR_REGISTRATION_URL,
  HOTSEAT_CTA_LABEL,
  WEBINAR_V2_EVENT_ISO,
  WEBINAR_V2_TIME_CONVERSIONS,
} from "@/lib/constants";

/**
 * "Your time: Wednesday, December 16 at 3:00 PM UTC", formatted in the
 * visitor's browser time zone from WEBINAR_V2_EVENT_ISO. Renders nothing on
 * the server or with JS disabled.
 */
export function YourTime({ className = "" }: { className?: string }) {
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
        }).format(new Date(WEBINAR_V2_EVENT_ISO))
      );
    } catch {
      setLabel(null);
    }
  }, []);

  if (!label) return null;
  return <p className={className}>Your time: {label}</p>;
}

/** Static zone line + visitor's local time, used in Hero and final close. */
export function EventTimes() {
  return (
    <>
      <p className="font-inter text-sm sm:text-base text-supporting leading-[1.6] mt-2">
        {WEBINAR_V2_TIME_CONVERSIONS}
      </p>
      <YourTime className="font-inter text-sm sm:text-base text-white mt-1" />
    </>
  );
}

/** "Get My Problem Solved Live" -> registration form, same tab. */
export function RegisterCta({ id }: { id?: string }) {
  return (
    <a
      id={id}
      href={WEBINAR_REGISTRATION_URL}
      className="bg-neon text-black font-space font-bold px-8 py-4 text-lg hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon active:scale-[0.98] transition-[background-color,transform] inline-block"
    >
      {HOTSEAT_CTA_LABEL}
    </a>
  );
}
