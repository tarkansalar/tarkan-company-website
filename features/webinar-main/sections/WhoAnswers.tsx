import { HOTSEAT_INSTAGRAM_URL, HOTSEAT_LINKEDIN_URL } from "@/lib/constants";
import { HOST_IMG } from "../data/images";

// Section 6 of the Hot Seat artifact: "Who Answers Your Question".
const SEATS = [
  ["Factory:", "my own in China, 50M+ units produced"],
  ["Private label:", "for brands like Zara, H&M and Louis Vuitton"],
  [
    "Brand:",
    "my own, One Green Elephant, $0 to $40M in two years, sold in Galeries Lafayette in Paris and 10 Corso Como in Milan",
  ],
  ["Retail:", "my own 17 stores"],
  ["Product:", "two world-first denim inventions"],
];

const linkClass =
  "text-neon underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon";

export default function WhoAnswers() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-10">
          Who Answers Your Question
        </h2>

        {/* Host photo */}
        <div className="bg-card-bg border-l-4 border-neon overflow-hidden w-full max-w-[260px] mx-auto mb-10">
          <img
            src={HOST_IMG}
            alt="Tarkan Salar"
            className="w-full aspect-[4/5] object-cover"
            style={{ objectPosition: "center 15%" }}
          />
        </div>

        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
          <p className="text-white">
            <strong>
              I&apos;m Tarkan Salar. Not a coach. An entrepreneur since I was
              18.
            </strong>
          </p>
          <p>
            I built from zero, with my own money, and sat in every seat you sit
            in:
          </p>
          <ul className="space-y-3">
            {SEATS.map(([label, text]) => (
              <li key={label} className="border-l-2 border-neon/60 pl-4">
                <strong className="text-white">{label}</strong> {text}
              </li>
            ))}
          </ul>
          <p>
            All of it at the same time, for 26 years. That is why I can connect
            the dots and get to the core of a problem fast.
          </p>
          <p>
            Check me before you register:{" "}
            <a
              href={HOTSEAT_INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              Instagram
            </a>{" "}
            and{" "}
            <a
              href={HOTSEAT_LINKEDIN_URL}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              LinkedIn
            </a>
            . The videos are made to teach, not to collect views.
          </p>
        </div>
      </div>
    </section>
  );
}
