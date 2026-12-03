import { HOTSEAT_INSTAGRAM_URL, HOTSEAT_LINKEDIN_URL } from "@/lib/constants";
import Section from "../components/Section";
import { Bullets, Numbered } from "../components/Bullets";

const linkCls =
  "text-neon underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon transition-colors";

export function WhichOne() {
  return (
    <Section title="Which one is you?">
      <Bullets
        items={[
          "Sales are growing, but the margin is thin",
          "Sales are flat, and the margin shrinks every quarter",
          "Costs are eating the business faster than you can sell",
        ]}
      />
      <p>
        Different stage. Same problem. In almost every business I have worked
        with, it came down to <strong className="text-white">margin</strong>.
      </p>
    </Section>
  );
}

export function OnlyWay() {
  return (
    <Section title="There is only one way to raise it">
      <p className="text-white">
        Customers who pick you over the cheaper option, without
        second-guessing. Who come back. Who talk about you.
      </p>
      <p>
        That is hard. It is also the only thing a factory, a big brand or a
        cheaper seller cannot copy.
      </p>
      <p>
        Everyone wants a brand. But in a global Havas study, people said they
        would not miss 75% of brands.
      </p>
      <p>
        The ones they would miss are crystal clear on why people buy from them
        and how they make people feel. Apple runs on three words: simplicity,
        design, care. Amazon runs on two: price and convenience. Every
        decision, every department.
      </p>
      <p>
        That is a Code. When your operations and your marketing run on the same
        Code, customers feel it.{" "}
        <strong className="text-white">That is when they pick you.</strong>
      </p>
    </Section>
  );
}

export function TwoThings() {
  return (
    <Section title="You leave with two things">
      <Numbered
        items={[
          <>
            <strong className="text-white">Your biggest problem, solved live.</strong>{" "}
            Any part of your business.
          </>,
          <>
            <strong className="text-white">My suggestion for your own Code,</strong>{" "}
            yours to take away and use.
          </>,
        ]}
      />
    </Section>
  );
}

export function OneQuestion() {
  return (
    <Section title="What one question has been worth">
      <Bullets
        items={[
          "An aircraft supplier asked one question about a $2.7 billion government contract. The answer saved him $200 million.",
          "A product business cut its stock by $1.2 million.",
          "A brand grew 180% in 12 months, with higher margin and lower ad spend.",
        ]}
      />
      <p className="text-base lg:text-lg italic">
        Clients rarely allow their names in public, so I share the results
        without them.
      </p>
    </Section>
  );
}

export function WhoAnswers() {
  return (
    <Section title="Who answers your question">
      <p className="text-white">
        I&apos;m Tarkan Salar. Not a coach. An entrepreneur since I was 18.
      </p>
      <p>
        I built from zero, with my own money, and sat in every seat you sit in:
      </p>
      <Bullets
        items={[
          <><strong className="text-white">Factory:</strong> my own in China, 50M+ units produced</>,
          <><strong className="text-white">Private label:</strong> brands like Zara, H&amp;M and Louis Vuitton</>,
          <><strong className="text-white">Brand:</strong> my own, One Green Elephant, sold in the world&apos;s most wanted department and concept stores</>,
          <><strong className="text-white">Retail:</strong> my own 17 stores</>,
          <><strong className="text-white">Product:</strong> two world-first denim inventions, double-dye and triple-dye</>,
        ]}
      />
      <p>
        B2B, D2C and private label. From the factory floor to the digital and
        physical checkout. All of it at the same time, for 26 years.
      </p>
      <p>
        That is what you get. Add 12,000 hours of studying the best people in
        business, and I can do one thing very fast:{" "}
        <strong className="text-white">
          connect the dots and get to the core of a problem.
        </strong>
      </p>
    </Section>
  );
}

export function WhyFree() {
  return (
    <Section title="Why is it free?">
      <p>
        2027 will be brutal, and I want you to know who I am before it starts.
        Take it as my New Year&apos;s gift.
      </p>
      <p>
        Check me before you register:{" "}
        <a href={HOTSEAT_INSTAGRAM_URL} target="_blank" rel="noopener" className={linkCls}>
          Instagram
        </a>{" "}
        and{" "}
        <a href={HOTSEAT_LINKEDIN_URL} target="_blank" rel="noopener" className={linkCls}>
          LinkedIn
        </a>
        . The videos are made to teach, not to collect views.
      </p>
      <p className="text-white">
        If you think I know what I&apos;m talking about, show up. If not,
        don&apos;t.
      </p>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section title="How it works">
      <Numbered
        items={[
          "Reserve your seat. Name and email only.",
          <>
            Write your biggest problem in one sentence and add the number that
            hurts (optional). Example: &ldquo;My ad cost per order went from $12
            to $21 and my margin is down to 9%.&rdquo;
          </>,
          "Show up live and ask. No name or company needed.",
        ]}
      />
    </Section>
  );
}

export function Bonus() {
  return (
    <Section title="Free bonus if you stay to the end">
      <p>
        My book <em className="text-white">Manifest Success and Happiness</em>,
        my framework for setting vision and goals.
      </p>
    </Section>
  );
}
