import {
  WEBINAR_REGISTRATION_URL,
  HOTSEAT_EVENT_LABEL,
  HOTSEAT_TIME_CONVERSIONS,
  HOTSEAT_CTA_LABEL,
} from "@/lib/constants";
import LocalTime from "../components/LocalTime";

const STEPS = [
  "Reserve your seat. Name and email only.",
  "Write your biggest problem in one sentence and add the number that hurts (optional). Example: \u201cMy ad cost per order went from $12 to $21 and my margin is down to 9%.\u201d",
  "Show up live and ask. No name or company needed.",
];

// Text-swapped copy of features/webinar-main/sections/FinalClose.
export default function FinalClose() {
  return (
    <>
      {/* How it works + bonus */}
      <section className="py-24 lg:py-32 border-b border-neon/15">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-6">
            How It Works
          </h2>
          <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
            <ol className="space-y-4">
              {STEPS.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-space font-extrabold text-neon flex-shrink-0">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <div className="bg-card-bg border-l-4 border-neon p-6 lg:p-7 !mt-12">
              <div className="font-space font-bold text-[11px] tracking-wide uppercase text-neon mb-3">
                Free bonus if you stay to the end
              </div>
              <p className="font-inter text-lg text-white leading-[1.5]">
                My book <em>Manifest Success and Happiness</em>, my framework
                for setting vision and goals.
              </p>
            </div>
            <p className="text-white !mt-8">
              <strong>
                This will be the best decision you make in 2026 and the best
                preparation for 2027.
              </strong>
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="border-l-4 border-neon pl-5 mb-10">
            <div className="font-space font-bold text-lg sm:text-xl text-white leading-[1.35]">
              LIVE - {HOTSEAT_EVENT_LABEL}
            </div>
            <div className="font-inter text-sm text-supporting mt-1">
              {HOTSEAT_TIME_CONVERSIONS}
            </div>
            <LocalTime className="font-inter text-sm text-white mt-1" />
          </div>

          <a
            href={WEBINAR_REGISTRATION_URL}
            className="bg-neon text-black font-space font-bold px-8 py-4 text-lg hover:bg-white transition-colors inline-block"
          >
            {HOTSEAT_CTA_LABEL}
          </a>

          <p className="font-inter text-sm italic text-supporting mt-6">
            Live only. Your question gets answered only if you are in the room.
          </p>
        </div>
      </section>
    </>
  );
}
