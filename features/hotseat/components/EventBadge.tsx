import { HOTSEAT_EVENT_LABEL, HOTSEAT_TIME_CONVERSIONS } from "@/lib/constants";
import LocalTime from "./LocalTime";

export default function EventBadge() {
  return (
    <div className="border-l-4 border-neon pl-5">
      <p className="font-space font-bold text-sm sm:text-base lg:text-lg text-neon leading-[1.4] tracking-[0.06em]">
        FREE LIVE HOT SEAT · {HOTSEAT_EVENT_LABEL}
      </p>
      <p className="font-inter text-sm sm:text-base text-white/80 leading-[1.5] mt-2">
        {HOTSEAT_TIME_CONVERSIONS.split(" · ").map((item, i) => (
          <span key={item}>
            {i > 0 && " · "}
            <span className="whitespace-nowrap">{item}</span>
          </span>
        ))}
      </p>
      <LocalTime className="font-inter text-xs sm:text-sm text-supporting leading-[1.5] mt-1" />
    </div>
  );
}
