import { WEBINAR_REGISTRATION_URL, HOTSEAT_CTA_LABEL } from "@/lib/constants";

// Text-swapped copy of features/webinar-main/sections/WalkAways.
export default function WalkAways() {
  const items = [
    {
      num: "1",
      title: "Your biggest problem, solved live.",
      desc: "Any part of your business.",
    },
    {
      num: "2",
      title: "My suggestion for your own Code.",
      desc: "Yours to take away and use.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          You Leave With Two Things
        </h2>
        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.num}
              className="bg-card-bg border-l-4 border-neon p-6 lg:p-7"
            >
              <div className="flex gap-4">
                <span className="font-space font-extrabold text-2xl text-neon flex-shrink-0 leading-[1.3]">
                  {item.num}
                </span>
                <div>
                  <div className="font-space font-bold text-lg lg:text-xl text-white leading-[1.3]">
                    {item.title}
                  </div>
                  <p className="font-inter text-[16px] leading-[1.6] text-supporting mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <a
            href={WEBINAR_REGISTRATION_URL}
            className="bg-neon text-black font-space font-bold px-8 py-4 text-lg hover:bg-white transition-colors inline-block"
          >
            {HOTSEAT_CTA_LABEL}
          </a>
        </div>
      </div>
    </section>
  );
}
