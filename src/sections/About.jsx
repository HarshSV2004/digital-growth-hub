function About() {
  const stats = [
    {
      number: "06+",
      label: "Brands Worked With",
    },
    {
      number: "360°",
      label: "Digital Marketing",
    },
    {
      number: "100%",
      label: "Growth Focused",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#080808] py-12 sm:py-16 lg:py-20"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[#9b5de5]/[0.07] blur-[140px]"
      ></div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#d99a6c]/[0.05] blur-[130px]"
      ></div>

      {/* Main container */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d99a6c] sm:w-12"></span>

            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d99a6c] sm:text-xs">
              About Me
            </span>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d99a6c] sm:w-12"></span>
          </div>

          <h2 className="mx-auto max-w-3xl font-serif text-3xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Turning ideas into
            <span className="block bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent">
              digital growth.
            </span>
          </h2>
        </div>

        {/* Main content */}
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">

          {/* Left content */}
          <div>
            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
              I&apos;m Nisha, a certified digital marketer and the founder of
              Digital Growth Hub.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
              I help businesses build a strong digital presence through
              thoughtful strategy, creative content, and marketing that is
              designed to create real connections with their audience.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
              My approach is simple — understand the brand, understand the
              audience, and create digital experiences that help the business
              move forward.
            </p>

            {/* Signature */}
            <div className="mt-9 flex flex-col items-start">
              <div className="h-px w-10 bg-[#d99a6c]/60"></div>

              <span className="mt-4 font-serif text-xl italic text-white/80">
                Nisha Ahuja Tejwani
              </span>

              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-white/30">
                Founder
              </span>
            </div>
          </div>

          {/* Right philosophy card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8 lg:p-10">

              {/* Card glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#9b5de5]/10 blur-[70px]"
              ></div>

              <div className="relative">
                <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30">
                  My Philosophy
                </span>

                <h3 className="mt-5 max-w-md font-serif text-2xl leading-tight text-white sm:text-3xl">
                  Strategy first.
                  <br />
                  Creativity always.
                  <br />
                  Growth matters.
                </h3>

                <div className="mt-8 h-px w-full bg-white/[0.07]"></div>

                <p className="mt-7 text-sm leading-7 text-white/40">
                  Every brand has a story worth telling. My goal is to turn
                  that story into a digital presence people remember.
                </p>

                <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#d99a6c] shadow-[0_0_12px_rgba(217,154,108,0.7)]"></span>

                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/50">
                    Digital Growth Hub
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:mt-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] px-6 py-7 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.04] sm:px-7"
            >
              <div className="font-serif text-3xl text-white sm:text-4xl">
                {stat.number}
              </div>

              <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/30">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;