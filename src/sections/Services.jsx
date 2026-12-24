function Services() {
  const services = [
    {
      number: "01",
      title: "Social Media Marketing",
      description:
        "Building a strong social presence with strategic content, consistent communication, and audience-focused marketing.",
      tags: ["Instagram", "Content", "Growth"],
    },
    {
      number: "02",
      title: "Content Strategy",
      description:
        "Creating content plans that communicate your brand clearly, keep your audience engaged, and support your business goals.",
      tags: ["Strategy", "Creative", "Planning"],
    },
    {
      number: "03",
      title: "Digital Marketing",
      description:
        "Developing practical digital strategies that improve online visibility and connect your business with the right customers.",
      tags: ["Strategy", "Visibility", "Reach"],
    },
    {
      number: "04",
      title: "Brand Growth",
      description:
        "Strengthening your digital identity with consistent messaging, creative direction, and a clear brand presence.",
      tags: ["Branding", "Identity", "Positioning"],
    },
  ];

  const gmailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=ahujatejwaninisha@gmail.com&su=I%27d%20Like%20Help%20Growing%20My%20Business&body=Hi%20Nisha%2C%0A%0AI%27m%20interested%20in%20getting%20help%20with%20digital%20marketing%20for%20my%20business.%20I%27d%20love%20to%20discuss%20how%20Digital%20Growth%20Hub%20can%20help%20me%20improve%20my%20online%20presence%2C%20reach%20more%20customers%2C%20and%20grow%20my%20business.%0A%0APlease%20get%20in%20touch%20with%20me%20to%20discuss%20the%20next%20steps.%0A%0AThank%20you%21";

  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#080808]  py-12 text-white sm:py-16 lg:py-20"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#9b5de5]/[0.08] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#d99a6c]/[0.06] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b5de5]/[0.025] blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d99a6c] sm:w-12" />

            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d99a6c] sm:text-xs">
              What I Do
            </span>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d99a6c] sm:w-12" />
          </div>

          <h2 className="mx-auto max-w-3xl font-serif text-3xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Digital marketing
            <span className="block text-white/40">
              built around your growth.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            From strategy to execution, I help businesses create a digital
            presence that looks good, feels authentic, and works toward real
            business goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.045] sm:p-8 lg:p-10"
            >
              {/* Number */}
              <span className="absolute right-6 top-4 font-serif text-6xl font-medium text-white/[0.045] transition-all duration-500 group-hover:text-white/[0.09] sm:right-8 sm:text-7xl">
                {service.number}
              </span>

              <div className="relative z-10">
                {/* Small indicator */}
                <div className="mb-10 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#9b5de5] shadow-[0_0_12px_rgba(155,93,229,0.6)]" />

                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45">
                    Digital Growth Hub
                  </span>
                </div>

                {/* Title */}
                <h3 className="max-w-md font-serif text-2xl leading-tight text-white sm:text-3xl">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-5 max-w-lg text-sm leading-7 text-white/45 sm:text-base">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-white/45 transition-colors duration-300 group-hover:border-[#9b5de5]/20 group-hover:text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom line */}
              <div className="relative z-10 mt-9 flex items-center justify-between border-t border-white/[0.07] pt-5">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/25">
                  Strategy • Creativity • Growth
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-sm text-white/40 transition-all duration-300 group-hover:border-[#9b5de5]/40 group-hover:text-white">
                  ↗
                </span>
              </div>

              {/* Hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[#9b5de5]/10 blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-[#d99a6c]/[0.04] blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/[0.07] pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/45 sm:text-left">
            Have a business that&apos;s ready to grow digitally?
          </p>

         <a
  href="mailto:ahujatejwaninisha@gmail.com?subject=I'd%20Like%20Help%20Growing%20My%20Business&body=Hi%20Nisha%2C%0A%0AI%27m%20interested%20in%20getting%20help%20with%20digital%20marketing%20for%20my%20business.%20I%27d%20love%20to%20discuss%20how%20Digital%20Growth%20Hub%20can%20help%20me%20improve%20my%20online%20presence%2C%20reach%20more%20customers%2C%20and%20grow%20my%20business.%0A%0APlease%20get%20in%20touch%20with%20me%20to%20discuss%20the%20next%20steps.%0A%0AThank%20you!"
  className="inline-flex min-h-[48px] touch-manipulation items-center justify-center rounded-full bg-white px-6 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#080808] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-[#f5f3ef] hover:shadow-[0_10px_35px_rgba(255,255,255,0.12)]"
>
  Let&apos;s Talk
</a>
        </div>
      </div>
    </section>
  );
}

export default Services;