import {
  WEBINAR_REGISTRATION_URL,
  HOTSEAT_EVENT_ISO,
  HOTSEAT_EVENT_LABEL,
  HOTSEAT_TIME_CONVERSIONS,
  HOTSEAT_CTA_LABEL,
} from "@/lib/constants";
import CountdownTimer from "@/features/webinar-main/components/CountdownTimer";
import LocalTime from "../components/LocalTime";
import { TEASER_VIDEO, VSL_VIDEO } from "@/features/webinar-main/data/images";

// Text-swapped copy of features/webinar-main/sections/Hero (Hot Seat copy from
// notes/hotseat/copy.md). The VSL and teaser videos use the same assets,
// attributes and positions as /webinar. The Blue Ocean Code lockup, the pain
// questions and the bridge line have no Hot Seat copy and are not rendered.
export default function HeroMain() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-neon/15">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Audience */}
        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-supporting leading-[1.45] max-w-3xl mb-12">
          <strong className="text-white">FREE LIVE HOT SEAT</strong>
          <br />
          For TikTok Shop sellers, e-commerce brands and retail brands
        </p>

        {/* Webinar VSL - landscape 16:9, cover frame at 1s */}
        <video
          src={`${VSL_VIDEO}#t=1`}
          controls
          playsInline
          preload="metadata"
          className="w-full aspect-video bg-card-bg border-l-4 border-neon object-cover mb-12"
        />

        {/* Big Claim */}
        <h1 className="font-space font-extrabold text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-[-0.02em] text-white mb-10">
          Costs Will Rise Again in 2027.{" "}
          <span className="text-neon">
            Bring Me Your Biggest Business Problem. I Solve It Live.
          </span>
        </h1>

        {/* Subheading */}
        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-supporting leading-[1.45] max-w-3xl mb-10">
          <strong className="text-white">Closed room.</strong> Everyone who
          shows up gets to ask.
        </p>

        {/* Teaser Video - portrait 9:16 */}
        <div className="mb-10">
          <video
            src={`${TEASER_VIDEO}#t=1`}
            controls
            playsInline
            preload="metadata"
            className="w-full max-w-[320px] mx-auto aspect-[9/16] bg-card-bg border-l-4 border-neon object-cover"
          />
        </div>

        {/* Countdown Timer */}
        <div className="mb-10">
          <CountdownTimer targetIso={HOTSEAT_EVENT_ISO} />
        </div>

        {/* Event Details Box */}
        <div className="border-l-4 border-neon pl-5 mb-10">
          <div className="font-space font-bold text-lg sm:text-xl text-white leading-[1.35]">
            LIVE - {HOTSEAT_EVENT_LABEL}
          </div>
          <div className="font-inter text-sm text-supporting mt-1">
            {HOTSEAT_TIME_CONVERSIONS}
          </div>
          <LocalTime className="font-inter text-sm text-white mt-1" />
          <div className="font-inter text-sm text-supporting mt-1">
            Live only &middot; Free
          </div>
        </div>

        {/* CTA - same GHL form as /webinar, same tab */}
        <a
          id="hs-hero-cta"
          href={WEBINAR_REGISTRATION_URL}
          className="bg-neon text-black font-space font-bold px-8 py-4 text-lg hover:bg-white transition-colors inline-block"
        >
          {HOTSEAT_CTA_LABEL}
        </a>
      </div>
    </section>
  );
}
