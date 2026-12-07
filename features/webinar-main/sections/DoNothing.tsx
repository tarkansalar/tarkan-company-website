import { EventCard } from "./EventTime";

// Section 8 of the Hot Seat artifact: "And If You Do Nothing?" + final CTA.
export default function DoNothing() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-6">
          And If You Do Nothing?
        </h2>
        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting mb-12">
          <p>
            Then 2027 looks like 2026. Costs go up again. Your margin gets
            thinner. And you work harder for less.
          </p>
          <p>
            This is not a magic pill. But it is the best decision you make in
            2026 and the best preparation for 2027.
          </p>
        </div>

        <EventCard
          title="Wednesday, December 16. One live room."
          ctaId="wb-final-cta"
          note={
            <>
              Free &middot; Name and email only &middot; Bring your real
              problem
            </>
          }
        />
      </div>
    </section>
  );
}
