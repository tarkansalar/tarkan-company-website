import type { ReactNode } from "react";
import { RegisterCta } from "./EventTime";

// Section 3 of the Hot Seat artifact: "How It Works".
const STEPS: ReactNode[] = [
  <>
    <strong className="text-white">Register.</strong> Name and email only. Then
    join the WhatsApp group. The Zoom link is posted there.
  </>,
  <>
    <strong className="text-white">
      Write your biggest problem in one sentence.
    </strong>{" "}
    Add the number that hurts if you want. Example: &ldquo;My ad cost per order
    went from $12 to $21 and my margin is down to 9%.&rdquo;
  </>,
  <>
    <strong className="text-white">Show up live and ask.</strong> Nobody asks
    your name or your company.
  </>,
];

export default function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          How It Works
        </h2>
        <ol className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
          {STEPS.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-space font-extrabold text-2xl text-neon flex-shrink-0 leading-[1.3]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting mt-12 mb-10">
          Everyone who shows up gets the chance to speak. Too shy to go first?
          Listen, and watch how the others get solved. But if you want to bring
          me your problem, you will have the chance. That is the point of this
          call.
        </p>
        <RegisterCta id="wb-how-cta" />
      </div>
    </section>
  );
}
