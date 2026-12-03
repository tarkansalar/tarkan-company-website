import { HOTSEAT_INSTAGRAM_URL, HOTSEAT_LINKEDIN_URL } from "@/lib/constants";

const LINK =
  "text-white underline underline-offset-4 decoration-neon hover:text-neon transition-colors";

// Text-swapped copy of features/webinar-main/sections/WhyLive.
export default function WhyLive() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-6">
          Why Is It Free?
        </h2>
        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
          <p>
            2027 will be brutal, and I want you to know who I am before it
            starts.{" "}
            <strong className="text-white">
              Take it as my New Year&apos;s gift.
            </strong>
          </p>
          <p>
            Check me before you register:{" "}
            <a
              href={HOTSEAT_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Instagram
            </a>{" "}
            and{" "}
            <a
              href={HOTSEAT_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              LinkedIn
            </a>
            . The videos are made to teach, not to collect views.
          </p>
          <p>
            If you think I know what I&apos;m talking about, show up. If not,
            don&apos;t.
          </p>
        </div>
      </div>
    </section>
  );
}
