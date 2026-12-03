import type { ReactNode } from "react";

export default function Section({
  title,
  children,
  id,
  last,
}: {
  title?: ReactNode;
  children: ReactNode;
  id?: string;
  last?: boolean;
}) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 scroll-mt-24 ${last ? "" : "border-b border-neon/15"}`}
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {title && (
          <h2 className="font-space font-extrabold text-3xl lg:text-5xl text-white leading-[1.1] tracking-[-0.02em] mb-8">
            {title}
          </h2>
        )}
        <div className="space-y-6 font-inter text-[18px] lg:text-xl leading-[1.6] text-supporting">
          {children}
        </div>
      </div>
    </section>
  );
}
