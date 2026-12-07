import { WEBINAR_V2_EVENT_ISO } from "@/lib/constants";
import CountdownTimer from "../components/CountdownTimer";
import { VSL_VIDEO } from "../data/images";
import { EventTimes, RegisterCta } from "./EventTime";

// Section 1 of the Hot Seat artifact (refs/webinar-artifact, Tuan 7 Dec).
export default function HeroMain() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-neon/15">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Eyebrow */}
        <p className="font-space font-bold text-xs sm:text-sm tracking-[0.18em] uppercase text-neon mb-6">
          FREE LIVE HOT SEAT &middot; WEDNESDAY, DECEMBER 16
        </p>

        {/* Audience */}
        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-supporting leading-[1.45] max-w-3xl mb-4">
          For founders of product brands: supplements, wellness, health tech,
          beauty, fashion. Online, retail or wholesale.
        </p>
        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-white leading-[1.45] max-w-3xl mb-10">
          Costs will rise again in 2027. Your margin pays for it.
        </p>

        {/* Big Claim */}
        <h1 className="font-space font-extrabold text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-[-0.02em] text-white mb-8">
          Bring Me Your Biggest Business Problem.{" "}
          <span className="text-neon">I Solve It Live.</span>
        </h1>

        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-supporting leading-[1.45] max-w-3xl mb-12">
          One live room on Zoom. No slides. No pitch. You leave with your
          problem solved and your Blue Ocean Code.
        </p>

        {/* VSL - landscape 16:9, cover frame at 1s */}
        <video
          src={`${VSL_VIDEO}#t=1`}
          controls
          playsInline
          preload="metadata"
          className="w-full aspect-video bg-card-bg border-l-4 border-neon object-cover mb-12"
        />

        {/* Event details */}
        <div className="border-l-4 border-neon pl-5 mb-10">
          <div className="font-space font-bold text-lg sm:text-xl text-white leading-[1.35]">
            Live on Wednesday, December 16
          </div>
          <EventTimes />
        </div>

        {/* Countdown */}
        <div className="mb-10">
          <CountdownTimer targetIso={WEBINAR_V2_EVENT_ISO} />
        </div>

        <RegisterCta id="wb-hero-cta" />
        <p className="font-inter text-sm text-supporting mt-4">
          Free &middot; Name and email only &middot; Stay anonymous if you want
        </p>
      </div>
    </section>
  );
}
