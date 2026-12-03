/** Every "Get My Problem Solved Live" button scrolls to the form (#register). */
export default function CtaButton({ id }: { id?: string }) {
  return (
    <a
      id={id}
      href="#register"
      className="bg-neon text-black font-space font-bold px-8 py-4 text-lg hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon active:scale-[0.98] transition-[background-color,transform] inline-block text-center"
    >
      Get My Problem Solved Live
    </a>
  );
}
