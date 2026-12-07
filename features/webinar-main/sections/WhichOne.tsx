// Section 4 of the Hot Seat artifact: "Which One Is You?".
const STAGES = [
  ["Exploding.", "Sales grow, and the margin stays thin."],
  [
    "Stagnating.",
    "A discount here, an extra there. Every one comes out of your margin.",
  ],
  ["Failing.", "You grab any straw just to get cash in."],
];

export default function WhichOne() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          Which One Is You?
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {STAGES.map(([label, text]) => (
            <li
              key={label}
              className="bg-card-bg border-l-4 border-neon p-6 font-inter text-[17px] leading-[1.6] text-supporting"
            >
              <strong className="block font-space font-bold text-xl text-neon mb-2">
                {label}
              </strong>
              {text}
            </li>
          ))}
        </ul>
        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting mt-12">
          <p className="font-space font-bold text-2xl lg:text-3xl text-white leading-[1.3]">
            Different stage. Same problem. Thin margins.
          </p>
          <p>
            Margin is the oxygen of your business. You keep it when customers
            pick you over the cheaper option, come back and bring their
            friends.
          </p>
          <p>
            That happens when operations and marketing run on one clear
            standard. Apple runs on simplicity, design and care. Amazon runs on
            price and convenience. That is a Code, and on December 16 I give you
            yours.
          </p>
        </div>
      </div>
    </section>
  );
}
