import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import FloatingChat from "@/components/widgets/FloatingChat";
import Header from "@/features/hotseat-main/components/Header";
import HeroMain from "@/features/webinar-main/sections/Hero";
import TwoThings from "@/features/webinar-main/sections/TwoThings";
import HowItWorks from "@/features/webinar-main/sections/HowItWorks";
import WhichOne from "@/features/webinar-main/sections/WhichOne";
import CodeResults from "@/features/webinar-main/sections/CodeResults";
import WhoAnswers from "@/features/webinar-main/sections/WhoAnswers";
import Faq from "@/features/webinar-main/sections/Faq";
import DoNothing from "@/features/webinar-main/sections/DoNothing";

const TITLE = "Free Live Hot Seat · Bring Me Your Biggest Business Problem";
const DESCRIPTION =
  "One live room on Zoom. No slides. No pitch. You leave with your problem solved and your Blue Ocean Code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
  twitter: { title: TITLE, description: DESCRIPTION },
};

// /webinar v2: copy and section order from Tuan's Hot Seat artifact
// (refs/webinar-artifact/artifact-text-extract-2026-12-07.md). Header is the
// /hotseat header (same look, CTA "Get My Problem Solved Live" -> registration
// form, same tab). Every CTA goes to WEBINAR_REGISTRATION_URL.
export default function WebinarMainPage() {
  return (
    <>
      <Header />
      <HeroMain />
      <TwoThings />
      <HowItWorks />
      <WhichOne />
      <CodeResults />
      <WhoAnswers />
      <Faq />
      <DoNothing />
      <Footer />
      <FloatingChat />
    </>
  );
}
