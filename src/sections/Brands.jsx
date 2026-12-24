function Brands() {
    const brands = [
        {
            name: "Satnam",
            subtext: "Plywood And Hardware",
            className: "font-serif italic",
        },
        {
            name: "LAXMI",
            subtext: "CRATE INDUSTRIES",
            className: "font-sans font-bold tracking-[0.12em]",
        },
        {
            name: "Waheguru",
            subtext: "MOBILES and Repairing",
            className: "font-serif italic",
        },
        {
            name: "Laxmi",
            subtext: "Tomato Bhandar",
            className: "font-serif italic",
        },
        {
            name: "EXCELSIOR",
            subtext: "ENGLISH ACADEMY",
            className: "font-sans font-bold tracking-[0.08em]",
        },
        {
            name: "shivai",
            subtext: "DENTAL CLINIC",
            className: "font-sans font-light tracking-[0.09em]",
        },
         {
            name: "Yoga Studio By",
            subtext: "Simran Samat",
            className: "font-sans font-bold tracking-[0.08em]",
        }
    ];

    const BrandSet = () => (
        <div className="flex shrink-0 items-center">
            {brands.map((brand, index) => (
                <div
                    key={`${brand.name}-${index}`}
                    className="flex shrink-0 items-center"
                >
                    {/* Brand */}
                    <div className="flex h-24 w-[220px] shrink-0 flex-col items-center justify-center px-4 text-center sm:h-28 sm:w-[280px] lg:w-[310px]">
                        <span
                            className={`${brand.className} whitespace-nowrap text-[1.25rem] leading-none text-white/80 sm:text-[1.5rem] lg:text-[1.65rem]`}
                        >
                            {brand.name}
                        </span>

                        <span className="mt-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 sm:text-[11px] lg:text-xs">
                            {brand.subtext}
                        </span>
                    </div>

                    {/* Connector */}
                    <div className="flex w-12 shrink-0 items-center justify-center">
                        <span className="text-lg text-[#d99a6c]">
                            ✦
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <section
            id="brands"
            className="relative overflow-hidden border-y border-white/[0.06] bg-[#080808] py-14 sm:py-16 lg:py-20"
        >
            {/* =====================================================
          ANIMATION — KEPT INSIDE THIS COMPONENT
      ====================================================== */}

            <style>{`
        .brand-train {
          display: flex;
          width: max-content;
          animation: brandTrainMove 24s linear infinite;
        }

        .brand-train:hover {
          animation-play-state: paused;
        }

        @keyframes brandTrainMove {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .brand-train {
            animation-duration: 32s;
          }
        }
      `}</style>

            {/* =====================================================
          GLOW
      ====================================================== */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b5de5]/[0.06] blur-[130px]"
            />

            {/* =====================================================
          HEADING
      ====================================================== */}

            <div className="relative z-10 mx-auto mb-10 max-w-7xl px-5 text-center sm:mb-12 sm:px-8 lg:px-10">

                <div className="mb-4 flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d99a6c] sm:w-12" />

                    <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d99a6c] sm:text-xs">
                        Trusted By Brands
                    </span>

                    <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d99a6c] sm:w-12" />
                </div>

                <h2 className="font-serif text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                    Businesses I&apos;ve Worked With
                </h2>

                <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-white/40 sm:text-sm">
                    Helping businesses build visibility, connect with customers,
                    and grow in the digital world.
                </p>
            </div>

            {/* =====================================================
          TRAIN
      ====================================================== */}

            <div className="relative w-full overflow-hidden">

                {/* Left fade */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-[#080808] to-transparent sm:w-32 lg:w-44"
                />

                {/* Right fade */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-[#080808] to-transparent sm:w-32 lg:w-44"
                />

                {/* =================================================
            ACTUAL MOVING TRAIN
        ================================================== */}

                <div className="brand-train">

                    {/* First complete train */}
                    <BrandSet />

                    {/* Second identical train */}
                    <BrandSet />

                </div>
            </div>

            {/* =====================================================
          BOTTOM DETAIL
      ====================================================== */}

            <div className="mx-auto mt-9 flex max-w-7xl items-center justify-center px-5 sm:mt-11">

                <div className="h-px w-12 bg-white/10 sm:w-20" />

                <span className="mx-4 text-[8px] uppercase tracking-[0.3em] text-white/20">
                    Strategy • Creativity • Growth
                </span>

                <div className="h-px w-12 bg-white/10 sm:w-20" />

            </div>
        </section>
    );
}

export default Brands;