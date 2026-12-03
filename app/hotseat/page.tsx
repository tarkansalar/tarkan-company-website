import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import FloatingChat from "@/components/widgets/FloatingChat";
import Header from "@/features/hotseat-main/components/Header";
import HeroMain from "@/features/hotseat-main/sections/Hero";
import Credibility from "@/features/hotseat-main/sections/Credibility";
import WalkAways from "@/features/hotseat-main/sections/WalkAways";
import WorkshopPhoto from "@/features/hotseat-main/sections/WorkshopPhoto";
import WhyLive from "@/features/hotseat-main/sections/WhyLive";
import Qualification from "@/features/hotseat-main/sections/Qualification";
import FinalClose from "@/features/hotseat-main/sections/FinalClose";

const TITLE = "Free Live Hot Seat · Bring Me Your Biggest Business Problem";
const DESCRIPTION =
  "Costs will rise again in 2027. Bring me your biggest business problem. I solve it live. Free live hot seat for TikTok Shop sellers, e-commerce brands and retail brands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
  twitter: { title: TITLE, description: DESCRIPTION },
};

// Same layout, section order and styling as /webinar (app/webinar/page.tsx);
// features/hotseat-main holds text-swapped copies of features/webinar-main.
// CodeExplainer has no Hot Seat copy and is not rendered; WhatCodeChanges is
// replaced by its workshop photo only (WorkshopPhoto). Every CTA goes to
// WEBINAR_REGISTRATION_URL (same tab).
export default function HotSeatPage() {
  return (
    <>
      <Header />
      <HeroMain />
      <Credibility />
      <WalkAways />
      <WorkshopPhoto />
      <WhyLive />
      <Qualification />
      <FinalClose />
      <Footer />
      <FloatingChat />
    </>
  );
}
