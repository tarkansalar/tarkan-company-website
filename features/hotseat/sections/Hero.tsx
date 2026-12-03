import EventBadge from "../components/EventBadge";
import CtaButton from "../components/CtaButton";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-neon/15">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="mb-8">
          <EventBadge />
        </div>

        <p className="font-inter italic text-lg sm:text-xl text-supporting leading-[1.45] mb-10">
          For TikTok Shop sellers, e-commerce brands and retail brands
        </p>

        <h1 className="font-space font-extrabold text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-[-0.02em] text-white mb-10">
          Costs Will Rise Again in 2027.{" "}
          <span className="block mt-4 text-neon">
            Bring Me Your Biggest Business Problem. I Solve It Live.
          </span>
        </h1>

        <p className="font-inter text-lg sm:text-xl lg:text-2xl text-supporting leading-[1.45] max-w-3xl mb-10">
          Closed room. Everyone who shows up gets to ask.
        </p>

        <CtaButton id="hs-hero-cta" />
      </div>
    </section>
  );
}
