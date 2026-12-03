import type { Metadata } from "next";
import Header from "@/features/hotseat/components/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/features/hotseat/sections/Hero";
import {
  WhichOne,
  OnlyWay,
  TwoThings,
  OneQuestion,
  WhoAnswers,
  WhyFree,
  HowItWorks,
  Bonus,
} from "@/features/hotseat/sections/Body";
import FinalCta from "@/features/hotseat/sections/FinalCta";

const TITLE = "Free Live Hot Seat · Bring Me Your Biggest Business Problem";
const DESCRIPTION =
  "Costs will rise again in 2027. Bring me your biggest business problem. I solve it live. Free live hot seat for TikTok Shop sellers, e-commerce brands and retail brands.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function HotSeatPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhichOne />
        <OnlyWay />
        <TwoThings />
        <OneQuestion />
        <WhoAnswers />
        <WhyFree />
        <HowItWorks />
        <Bonus />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
