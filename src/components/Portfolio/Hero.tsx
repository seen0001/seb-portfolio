"use client";

export function Hero() {
  return (
    <section className="mx-auto flex min-h-[90vh] max-w-6xl items-center justify-center pb-10 pt-10">
      <div className="w-full">
        <div className="mx-auto max-w-6xl text-center text-fg">
          <h1 className="text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            <span className="text-[5.2rem]" style={{ fontFamily: "var(--font-great-vibes)" }}>
              S
            </span>
            EBASTIAN{" "}
            <span className="text-[5.2rem]" style={{ fontFamily: "var(--font-great-vibes)" }}>
              E
            </span>
            LIAS
          </h1>
          <p className="text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            STUDENT FULL STACK
          </p>
          <p className="mt-2 text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            WEB DEVELOPER
          </p>
          <p className="mt-2 text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            CURRENTLY BUILDING @FACT
          </p>
          <p className="mt-2 text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            BASED IN COPENHAGEN
          </p>
          <p className="mt-2 text-[3.6rem] leading-[0.95]" style={{ fontFamily: "var(--font-editorial-new)" }} data-hero-line>
            ✧FOLIO©2026✧
          </p>
        </div>
      </div>
    </section>
  );
}
