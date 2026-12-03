import EventBadge from "../components/EventBadge";
import CtaButton from "../components/CtaButton";
import RegisterForm from "../components/RegisterForm";

export default function FinalCta() {
  return (
    <>
      <section className="py-20 lg:py-28 border-b border-neon/15">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <p className="font-space font-extrabold text-2xl lg:text-4xl text-white leading-[1.2] tracking-[-0.02em] mb-10">
            This will be the best decision you make in 2026 and the best
            preparation for 2027.
          </p>
          <CtaButton />
          <p className="font-inter text-base lg:text-lg italic text-supporting mt-6">
            Live only. Your question gets answered only if you are in the room.
          </p>
        </div>
      </section>

      <section id="register" className="py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="mb-8">
            <EventBadge />
          </div>
          <RegisterForm />
        </div>
      </section>
    </>
  );
}
