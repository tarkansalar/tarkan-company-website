import { WORKSHOP_IMG } from "@/features/webinar-main/data/images";

// Image-only counterpart of features/webinar-main/sections/WhatCodeChanges:
// same section spacing and photo frame (16:9, border, object position), no
// webinar copy and no caption.
export default function WorkshopPhoto() {
  return (
    <section className="py-24 lg:py-32 border-b border-neon/15">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="bg-card-bg border-l-4 border-neon overflow-hidden">
          <img
            src={WORKSHOP_IMG}
            alt="Workshop with elite entrepreneurs - Dubai Harbour"
            className="w-full object-cover aspect-[16/9]"
            style={{ objectPosition: "center 40%" }}
          />
        </div>
      </div>
    </section>
  );
}
