import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#F5F1E8] py-16 md:py-20">

      <div className="absolute inset-y-0 right-0 w-full md:w-[68%]">
        <Image
          src="/images/profile.jpg"
          alt="Portrait of Samuel Makau Kieha"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 68vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1E8]/70 via-[#F5F1E8]/15 to-transparent" />
      </div>

      <div className="container relative z-10">
        <div className="hero-panel relative flex min-h-[620px] w-full max-w-[900px] -translate-x-4 flex-col items-center justify-center gap-10 rounded-[36px] bg-[#183D32] px-8 py-12 text-center text-white shadow-2xl md:-translate-x-20 md:gap-12 md:px-20 md:py-14">

          {/* Name */}
          <div className="hero-item w-full">
            <h1 className="font-[var(--font-manrope)] text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
              Samuel Makau
              <span className="mt-2 block text-[#D99A70]">
                Kieha.
              </span>
            </h1>
          </div>

          {/* Tagline and description */}
          <div className="hero-item flex w-full flex-col items-center">
            <h2 className="mb-5 w-full max-w-[580px] font-[var(--font-manrope)] text-xl font-semibold leading-relaxed text-white md:text-2xl">
              Let's create, innovate, and nurture together.
            </h2>

            <p className="w-full max-w-[520px] font-[var(--font-inter)] text-sm leading-8 text-white/75 md:text-base">
              Exploring how technology, business and people can come together
              to create meaningful and lasting impact.
            </p>
          </div>

          {/* Buttons */}
          <div className="hero-item flex w-full flex-wrap items-center justify-center gap-5">

            <Link
              href="#work"
              className="flex min-h-[76px] min-w-[240px] items-center justify-center rounded-full bg-[#D99A70] px-12 py-6 text-lg font-bold text-[#183D32] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white md:min-w-[260px] md:text-xl"
            >
              Explore My Work
            </Link>

            <Link
              href="#contact"
              className="flex min-h-[76px] min-w-[240px] items-center justify-center rounded-full border-2 border-white/50 px-12 py-6 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#183D32] md:min-w-[260px] md:text-xl"
            >
              Let's Connect
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
