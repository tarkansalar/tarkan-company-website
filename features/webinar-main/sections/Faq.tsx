// Section 7 of the Hot Seat artifact: "Your Questions".
const FAQ = [
  [
    "Why is it free?",
    "2027 will be brutal on margins, and I'd rather show you what I do than tell you about it.",
  ],
  [
    "Is there a pitch?",
    "No slides. No pitch. You bring the problem, I solve it with you.",
  ],
  [
    "Do I have to speak?",
    "No. You can listen and stay anonymous. Nobody asks your name or your company.",
  ],
  [
    "I don't sell fashion. Does it work for me?",
    "Supplements, wellness, health tech, beauty, fashion. It doesn't matter. At every stage it comes down to margin.",
  ],
  [
    "Is there a replay?",
    "No. Live only. Your question gets answered only if you are in the room.",
  ],
];

export default function Faq() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          Your Questions
        </h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ.map(([q, a]) => (
            <div key={q} className="py-6">
              <h3 className="font-space font-bold text-lg lg:text-xl text-white leading-[1.3]">
                {q}
              </h3>
              <p className="font-inter text-[16px] lg:text-[17px] leading-[1.6] text-supporting mt-2">
                {a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
