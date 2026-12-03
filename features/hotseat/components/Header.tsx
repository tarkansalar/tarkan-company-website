import Image from "next/image";
import Link from "next/link";

// Copy of the site header for /hotseat: the CTA scrolls to #register instead
// of opening the booking calendar.
export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-neon/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex justify-between items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-space font-bold text-white"
        >
          <Image
            src="https://wobiecnlwkpkjseambzd.supabase.co/storage/v1/object/public/tarkan-company-asset/Logo.png"
            alt="Be Unstoppable 365"
            width={48}
            height={48}
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            priority
          />
          <span className="hidden sm:inline text-base lg:text-2xl font-extrabold tracking-tight text-neon">
            BE UNSTOPPABLE 365
          </span>
        </Link>
        <a
          href="#register"
          className="bg-neon text-black font-space font-bold px-3 py-2 text-[11px] sm:px-4 sm:py-2.5 sm:text-xs lg:px-6 lg:py-3 lg:text-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon transition-colors inline-block whitespace-nowrap"
        >
          Get My Problem Solved Live
        </a>
      </div>
    </header>
  );
}
