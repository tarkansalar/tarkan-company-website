import { HOST_IMG, WORKSHOP_IMG } from "@/features/webinar-main/data/images";

const SEATS: Array<[string, string]> = [
  ["Factory", "my own in China, 50M+ units produced"],
  ["Private label", "brands like Zara, H&M and Louis Vuitton"],
  [
    "Brand",
    "my own, One Green Elephant, sold in the world\u2019s most wanted department and concept stores",
  ],
  ["Retail", "my own 17 stores"],
  ["Product", "two world-first denim inventions, double-dye and triple-dye"],
];

const RESULTS = [
  "An aircraft supplier asked one question about a $2.7 billion government contract. The answer saved him $200 million.",
  "A product business cut its stock by $1.2 million.",
  "A brand grew 180% in 12 months, with higher margin and lower ad spend.",
];

// Text-swapped copy of features/webinar-main/sections/Credibility.
export default function Credibility() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-6">
          Who Answers Your Question
        </h2>
        <div>
          {/* Host photo */}
          <div className="bg-card-bg border-l-4 border-neon overflow-hidden w-full max-w-[260px] mx-auto mb-10">
            <img
              src={HOST_IMG}
              alt="Tarkan Salar"
              className="w-full aspect-[4/5] object-cover"
              style={{ objectPosition: "center 15%" }}
            />
            <div className="border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-center">
              <p className="font-inter text-sm text-white font-medium tracking-wide">
                Tarkan Salar
              </p>
            </div>
          </div>

          <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
            <p>
              I&apos;m Tarkan Salar. Not a coach. An entrepreneur since I was 18.
            </p>
            <p>
              I built from zero, with my own money, and sat in every seat you
              sit in:
            </p>
            <ul className="space-y-4">
              {SEATS.map(([label, text]) => (
                <li key={label} className="flex gap-3">
                  <span className="text-neon font-bold flex-shrink-0">•</span>
                  <span>
                    <strong className="text-white">{label}:</strong> {text}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              B2B, D2C and private label. From the factory floor to the digital
              and physical checkout. All of it at the same time, for 26 years.
            </p>
            <p className="text-white">
              <strong>
                That is what you get. Add 12,000 hours of studying the best
                people in business, and I can do one thing very fast: connect
                the dots and get to the core of a problem.
              </strong>
            </p>
          </div>
        </div>

        {/* Proof - client results */}
        <div className="mt-16 pt-12 border-t border-neon/15">
          <h3 className="font-space font-extrabold text-2xl lg:text-3xl text-white leading-[1.2] tracking-[-0.02em] mb-8">
            What one question has been worth
          </h3>

          {/* Workshop photo (frame + caption as in webinar-main WhatCodeChanges) */}
          <div className="bg-card-bg border-l-4 border-neon overflow-hidden mb-10">
            <img
              src={WORKSHOP_IMG}
              alt="Workshop with elite entrepreneurs - Dubai Harbour"
              className="w-full object-cover aspect-[16/9]"
              style={{ objectPosition: "center 40%" }}
            />
            <div className="border-t border-white/10 bg-white/[0.03] px-5 py-3 text-center">
              <p className="font-inter text-sm text-white font-medium tracking-wide">
                Workshop with elite entrepreneurs - Dubai Harbour
              </p>
            </div>
          </div>

          <div className="space-y-6 mb-6">
            {RESULTS.map((r) => (
              <div
                key={r}
                className="bg-card-bg border-l-4 border-neon p-6 lg:p-7"
              >
                <p className="font-inter text-lg text-white leading-[1.5]">
                  {r}
                </p>
              </div>
            ))}
          </div>

          <p className="font-inter text-[17px] leading-[1.6] text-supporting italic">
            Clients rarely allow their names in public, so I share the results
            without them.
          </p>
        </div>
      </div>
    </section>
  );
}
