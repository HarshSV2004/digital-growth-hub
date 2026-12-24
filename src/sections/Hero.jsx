function Hero() {
  return (
    <section
  id="home"
  className="relative isolate min-h-screen overflow-hidden bg-[#080808] pt-20 sm:pt-24 lg:pt-20"
>
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      {/* Main purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[30%] top-[40%] -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b4bb7]/12 blur-[140px] sm:h-[600px] sm:w-[600px] sm:blur-[170px]"
      />

      {/* Warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[18%] -z-10 h-[350px] w-[350px] rounded-full bg-[#d99a6c]/8 blur-[130px] sm:h-[500px] sm:w-[500px]"
      />

      {/* Bottom purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-15%] right-[15%] -z-10 h-[400px] w-[400px] rounded-full bg-[#9b5de5]/10 blur-[140px] sm:h-[550px] sm:w-[550px]"
      />

      {/* Very subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* =========================================================
          MAIN CONTAINER
      ========================================================== */}

      <div className="relative mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">

        <div className="grid min-h-[calc(100vh-112px)] items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 xl:gap-12">

          {/* =====================================================
              LEFT — HERO CONTENT
          ====================================================== */}

          <div className="relative z-20 max-w-2xl lg:py-10">

            {/* Small eyebrow */}
            {/* <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-md sm:mb-7">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-[#d99a6c] shadow-[0_0_12px_#d99a6c]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#d9b99f] sm:text-xs">
                Digital Marketing Expert
              </span>
            </div> */}

            {/* =================================================
                MAIN HEADLINE
            ================================================== */}

            <h1 className="font-serif text-[2.75rem] font-medium leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.65rem]">

              <span className="block">
                I Help Brands
              </span>

              <span className="mt-1 block">
                <span className="text-[#d99a6c]">
                  Grow,
                </span>{" "}
                <span className="bg-gradient-to-r from-[#f0a0b0] via-[#c777d8] to-[#9b5de5] bg-clip-text text-transparent">
                  Engage
                </span>{" "}
                <span className="text-white">
                  &amp; Scale
                </span>
              </span>

              <span className="mt-1 block text-white/95">
                in the Digital World
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-lg text-sm leading-7 text-white/55 sm:mt-8 sm:text-base sm:leading-8">
              Strategic digital marketing solutions that help brands build
              visibility, connect with their audience, and achieve measurable
              growth in the digital world.
            </p>

            {/* =================================================
                CTA BUTTONS
            ================================================== */}

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">

              {/* Primary */}
              <a
                href="#contact"
                className="group inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#e98a9d] to-[#9b5de5] px-6 text-sm font-medium text-white shadow-[0_14px_40px_rgba(155,93,229,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(155,93,229,0.28)] sm:px-7"
              >
                Let&apos;s Work Together

                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* Secondary */}
              <a
                href="#work"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.025] px-6 text-sm font-medium text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06] hover:text-white sm:px-7"
              >
                View My Work
              </a>
            </div>

            {/* =================================================
                TRUST LINE
            ================================================== */}

            <div className="mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-white/30 sm:mt-10">
              <span className="h-px w-8 bg-white/20" />

              <span>
                Strategy
              </span>

              <span className="text-white/15">
                •
              </span>

              <span>
                Creativity
              </span>

              <span className="text-white/15">
                •
              </span>

              <span>
                Growth
              </span>
            </div>
          </div>

          {/* =====================================================
              RIGHT — NISHA'S ACTUAL PHOTO
          ====================================================== */}

          <div className="relative mx-auto w-full max-w-[680px] lg:ml-auto">

            {/* -------------------------------------------------
                PHOTO GLOW
            -------------------------------------------------- */}

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b5de5]/15 blur-[100px] sm:blur-[130px]"
            />

            {/* Warm edge glow */}
            <div
              aria-hidden="true"
              className="absolute bottom-[10%] right-[8%] h-[30%] w-[25%] rounded-full bg-[#d99a6c]/10 blur-[80px]"
            />

            {/* -------------------------------------------------
                PHOTO FRAME
            -------------------------------------------------- */}

            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/[0.10] bg-[#111111] shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:rounded-[2.5rem]">

              {/* Image */}
              <img
                src="/images/nisha-hero.PNG"
                alt="Nisha, founder of Digital Growth Hub"
                className="block h-auto w-full object-cover"
              />

              {/* -------------------------------------------------
                  SOFT GRADIENT OVERLAY
              -------------------------------------------------- */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/45 via-transparent to-transparent"
              />

              {/* -------------------------------------------------
                  BOTTOM GLASS LABEL
              -------------------------------------------------- */}

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">

                <div className="rounded-2xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-xl sm:px-5">

                 <p className="mt-1 text-sm font-medium text-white sm:text-base font-serif">
                    Nisha Ahuja Tejwani
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#d99a6c]">
                    Founder
                  </p>

                </div>

                <div className="hidden rounded-full border border-white/10 bg-black/35 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/55 backdrop-blur-xl sm:block">
                  Grow Brands. Build Futures.
                </div>
              </div>
            </div>

            {/* -------------------------------------------------
                DECORATIVE CORNER
            -------------------------------------------------- */}

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 z-0 h-20 w-20 rounded-full border border-[#9b5de5]/20 sm:-bottom-5 sm:-left-5 sm:h-28 sm:w-28"
            />

            <div
              aria-hidden="true"
              className="absolute -right-2 -top-2 z-0 h-16 w-16 rounded-full border border-[#d99a6c]/15 sm:-right-4 sm:-top-4 sm:h-24 sm:w-24"
            />
          </div>
        </div>
      </div>

      {/* =========================================================
          SCROLL INDICATOR
      ========================================================== */}

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/25 sm:flex">
        <span>
          Scroll to explore
        </span>

        <span className="h-5 w-px bg-white/20" />
      </div>

      {/* Bottom line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#9b5de5]/40 to-transparent"
      />
    </section>
  );
}

export default Hero;