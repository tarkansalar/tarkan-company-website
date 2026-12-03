const STAGES = [
  "Sales are growing, but the margin is thin",
  "Sales are flat, and the margin shrinks every quarter",
  "Costs are eating the business faster than you can sell",
];

// Text-swapped copy of features/webinar-main/sections/Qualification.
export default function Qualification() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-6">
          Which One Is You?
        </h2>

        <div className="mb-12">
          <ul className="space-y-4 font-inter text-[16px] lg:text-lg leading-[1.6] text-supporting mb-6">
            {STAGES.map((s) => (
              <li key={s} className="flex gap-3">
                <span className="text-neon font-bold flex-shrink-0">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <p className="font-inter text-[16px] lg:text-lg leading-[1.6] text-supporting">
            Different stage. Same problem.{" "}
            <strong className="text-white">
              In almost every business I have worked with, it came down to
              margin.
            </strong>
          </p>
        </div>

        <div>
          <h3 className="font-space font-bold text-lg lg:text-xl text-white leading-[1.3] mb-4">
            There is only one way to raise it
          </h3>
          <div className="space-y-4 font-inter text-[16px] lg:text-lg leading-[1.6] text-supporting">
            <p>
              Customers who pick you over the cheaper option, without
              second-guessing. Who come back. Who talk about you.
            </p>
            <p>
              That is hard. It is also the only thing a factory, a big brand or
              a cheaper seller cannot copy.
            </p>
            <p>
              Everyone wants a brand. But in a global Havas study, people said
              they would not miss 75% of brands.
            </p>
            <p>
              The ones they would miss are crystal clear on why people buy from
              them and how they make people feel. Apple runs on three words:
              simplicity, design, care. Amazon runs on two: price and
              convenience. Every decision, every department.
            </p>
            <p>
              That is a Code.{" "}
              <strong className="text-white">
                When your operations and your marketing run on the same Code,
                customers feel it. That is when they pick you.
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
