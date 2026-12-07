// Section 2 of the Hot Seat artifact: "You Leave With Two Things".
const ITEMS = [
  {
    num: "1",
    title: "Your biggest problem, solved live.",
    desc: "Any part of your business. I don't need your whole story. After 30 years of building businesses, I find the one thing to fix first.",
  },
  {
    num: "2",
    title: "Your Blue Ocean Code.",
    desc: "The one standard your whole company runs on, from the warehouse to the ad. The first step you can start within an hour.",
  },
];

export default function TwoThings() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-12">
          You Leave With Two Things
        </h2>
        <div className="space-y-6">
          {ITEMS.map((item) => (
            <div
              key={item.num}
              className="bg-card-bg border-l-4 border-neon p-6 lg:p-7"
            >
              <div className="flex gap-4">
                <span className="font-space font-extrabold text-2xl text-neon flex-shrink-0 leading-[1.3]">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-space font-bold text-lg lg:text-xl text-white leading-[1.3]">
                    {item.title}
                  </h3>
                  <p className="font-inter text-[16px] lg:text-[17px] leading-[1.6] text-supporting mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting mt-12">
          <p>
            Depending on company size, this normally costs $500 to $5,000.{" "}
            <strong className="text-white">For you it&apos;s free.</strong>
          </p>
          <p>
            Show up live and you also get my book,{" "}
            <em className="text-white">Can&apos;t Stop Me</em>, to set your
            goals for 2027.
          </p>
        </div>
      </div>
    </section>
  );
}
