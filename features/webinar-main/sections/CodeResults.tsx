// Section 5 of the Hot Seat artifact: "What Happens When a Company Gets Its Code".
const CASES = [
  {
    stat: "$1.2M",
    statSub: "in cash freed",
    who: "A US streetwear brand",
    text: "had dead stock, and their cash was stuck in it. They cut the collection, sharpened the message and cleared the stock. The cash went straight back into what worked.",
  },
  {
    stat: "140%",
    statSub: "growth, year on year",
    who: "A supplement company",
    text: "sold to everyone. They made one decision: only women in menopause. New formulation, new packaging, everything built around her.",
  },
  {
    stat: "From down 25% to up over 80%",
    statSub: "",
    who: "A yoga brand",
    text: "found a new path: yoga fused with health tech. Then an infrared mask. Then more.",
  },
];

export default function CodeResults() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          What Happens When a Company Gets Its Code
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {CASES.map((c) => (
            <div
              key={c.who}
              className="bg-card-bg border-l-4 border-neon p-6 lg:p-7 flex flex-col"
            >
              <div className="font-space font-extrabold text-3xl lg:text-4xl text-neon leading-[1.1] tracking-[-0.02em]">
                {c.stat}
              </div>
              {c.statSub && (
                <div className="font-space font-bold text-sm tracking-wide text-white mt-2">
                  {c.statSub}
                </div>
              )}
              <p className="font-inter text-[16px] leading-[1.6] text-supporting mt-5">
                <strong className="text-white">{c.who}</strong> {c.text}
              </p>
            </div>
          ))}
        </div>
        <p className="font-inter text-sm italic text-supporting mt-8">
          No names. Clients rarely allow it.
        </p>
      </div>
    </section>
  );
}
