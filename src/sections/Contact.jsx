function Contact() {
  const emailAddress = "ahujatejwaninisha@gmail.com";

  const emailSubject = "I'd Like Help Growing My Business";

  const emailBody = `Hi Nisha,

I'm interested in getting help with digital marketing for my business. I'd love to discuss how Digital Growth Hub can help me improve my online presence, reach more customers, and grow my business.

Please get in touch with me to discuss the next steps.

Thank you!`;

  // Mobile / tablet email link
  const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  // Desktop Gmail compose link
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    emailAddress
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
    emailBody
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] py-12 sm:py-16 lg:py-20"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b5de5]/[0.055] blur-[120px] sm:h-[500px] sm:w-[600px] sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[300px] w-[300px] rounded-full bg-[#d99a6c]/[0.05] blur-[110px] sm:h-[350px] sm:w-[350px] sm:blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* ===================================================== */}
        {/* SECTION HEADING */}
        {/* ===================================================== */}

        <div className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-14 lg:mb-16">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#d99a6c] sm:w-12" />

            <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.22em] text-[#d99a6c] sm:text-xs sm:tracking-[0.28em]">
              Let&apos;s Connect
            </span>

            <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#d99a6c] sm:w-12" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-[2.25rem] font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Ready to grow
            <span className="block text-white/40">
              your digital presence?
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl px-2 text-sm leading-7 text-white/40 sm:mt-6 sm:px-0 sm:text-base sm:leading-8">
            Let&apos;s talk about your business, your goals, and how Digital
            Growth Hub can help you move forward.
          </p>
        </div>

        {/* ===================================================== */}
        {/* MAIN CTA CARD */}
        {/* ===================================================== */}

        <div className="mx-auto w-full max-w-6xl">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#101012] sm:rounded-[2rem]">
            {/* Card glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#9b5de5]/[0.08] blur-[90px] sm:h-72 sm:w-72 sm:blur-[100px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-[#d99a6c]/[0.045] blur-[100px] sm:h-72 sm:w-72 sm:blur-[110px]"
            />

            {/* ================================================= */}
            {/* CTA CONTENT */}
            {/* ================================================= */}

            <div className="relative grid gap-10 px-5 py-8 sm:gap-12 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-14 lg:py-16">
              {/* LEFT CONTENT */}
              <div className="min-w-0">
                {/* Small heading */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 shrink-0 bg-[#d99a6c]/70 sm:w-8" />

                  <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/35 sm:text-[10px] sm:tracking-[0.28em]">
                    Start a Conversation
                  </span>
                </div>

                {/* Main CTA heading */}
                <h3 className="mt-6 max-w-3xl font-serif text-[1.9rem] font-medium leading-[1.15] tracking-[-0.035em] text-white sm:mt-7 sm:text-4xl lg:text-5xl">
                  Let&apos;s turn your business goals into
                  <span className="block text-white/90">
                    digital growth.
                  </span>
                </h3>

                {/* Description */}
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:mt-6 sm:text-base sm:leading-8">
                  Whether you need social media marketing, content strategy,
                  digital marketing, or help building your brand online,
                  I&apos;d love to hear about your business.
                </p>
              </div>

              {/* ================================================= */}
              {/* CONTACT BUTTONS */}
              {/* ================================================= */}

              <div className="flex w-full min-w-0 flex-col gap-4 lg:w-[300px]">
                {/* ================================================= */}
                {/* INSTAGRAM */}
                {/* ================================================= */}

                <a
                  href="https://www.instagram.com/digitalnishaahujatejwani/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Digital Growth Hub on Instagram"
                  className="group flex min-h-[62px] w-full touch-manipulation items-center justify-between rounded-full border border-[#9b5de5]/40 bg-white/[0.025] px-5 transition-all duration-300 active:scale-[0.98] sm:px-6 lg:hover:-translate-y-1 lg:hover:border-[#d99a6c]/60 lg:hover:bg-white/[0.05] lg:hover:shadow-[0_12px_40px_rgba(155,93,229,0.12)]"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    {/* Instagram logo */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="instagramGradient"
                          x1="3"
                          y1="21"
                          x2="21"
                          y2="3"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#FFDC80" />
                          <stop offset="0.35" stopColor="#F77737" />
                          <stop offset="0.65" stopColor="#E1306C" />
                          <stop offset="1" stopColor="#833AB4" />
                        </linearGradient>
                      </defs>

                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="5"
                        stroke="url(#instagramGradient)"
                        strokeWidth="2"
                      />

                      <circle
                        cx="12"
                        cy="12"
                        r="4"
                        stroke="url(#instagramGradient)"
                        strokeWidth="2"
                      />

                      <circle
                        cx="17.4"
                        cy="6.6"
                        r="1"
                        fill="#E1306C"
                      />
                    </svg>

                    <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:text-[10px] sm:tracking-[0.2em]">
                      Message Me on Instagram
                    </span>
                  </span>

                  <span className="ml-3 shrink-0 text-lg text-[#d99a6c] transition-transform duration-300 lg:group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                {/* ================================================= */}
                {/* EMAIL — MOBILE / TABLET */}
                {/* ================================================= */}

                <a
                  href={mailtoLink}
                  aria-label="Send an email to Digital Growth Hub"
                  className="flex min-h-[62px] w-full touch-manipulation items-center justify-between rounded-full bg-white px-5 text-[#080808] transition-all duration-300 active:scale-[0.98] sm:px-6 lg:hidden"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    {/* Gmail logo */}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 18.5v-13Z"
                        opacity="0"
                      />

                      <path
                        fill="#EA4335"
                        d="M3 6.2V18a2 2 0 0 0 2 2h2V9.2L12 13l5-3.8V20h2a2 2 0 0 0 2-2V6.2l-2-1.5v7.2L12 16.2 5 11.9V4.7L3 6.2Z"
                      />

                      <path
                        fill="#4285F4"
                        d="M5 4.7v7.2l2 1.55V9.2L5 7.7V4.7Z"
                      />

                      <path
                        fill="#34A853"
                        d="M17 9.2v4.25l2-1.55V6.9l-2 2.3Z"
                      />

                      <path
                        fill="#FBBC04"
                        d="m3 6.2 2 1.5V4.7L3.8 5.6A2 2 0 0 0 3 6.2Z"
                      />
                    </svg>

                    <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.2em]">
                      Email Me
                    </span>
                  </span>

                  <span className="ml-3 shrink-0 text-lg text-[#555]">
                    ↗
                  </span>
                </a>

                {/* ================================================= */}
                {/* EMAIL — DESKTOP */}
                {/* ================================================= */}

                <a
                  href={gmailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Gmail and compose an email to Digital Growth Hub"
                  className="group hidden min-h-[62px] w-full touch-manipulation items-center justify-between rounded-full bg-white px-5 text-[#080808] transition-all duration-300 active:scale-[0.98] sm:px-6 lg:flex lg:hover:-translate-y-1 lg:hover:bg-[#f5f3ef] lg:hover:shadow-[0_12px_40px_rgba(255,255,255,0.12)]"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    {/* Gmail logo */}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 18.5v-13Z"
                        opacity="0"
                      />

                      <path
                        fill="#EA4335"
                        d="M3 6.2V18a2 2 0 0 0 2 2h2V9.2L12 13l5-3.8V20h2a2 2 0 0 0 2-2V6.2l-2-1.5v7.2L12 16.2 5 11.9V4.7L3 6.2Z"
                      />

                      <path
                        fill="#4285F4"
                        d="M5 4.7v7.2l2 1.55V9.2L5 7.7V4.7Z"
                      />

                      <path
                        fill="#34A853"
                        d="M17 9.2v4.25l2-1.55V6.9l-2 2.3Z"
                      />

                      <path
                        fill="#FBBC04"
                        d="m3 6.2 2 1.5V4.7L3.8 5.6A2 2 0 0 0 3 6.2Z"
                      />
                    </svg>

                    <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.2em]">
                      Email Me
                    </span>
                  </span>

                  <span className="ml-3 shrink-0 text-lg text-[#555] transition-transform duration-300 lg:group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================== */}
        {/* FOOTER */}
        {/* ===================================================== */}

        <footer className="mt-10 border-t border-white/[0.06] pt-8 sm:mt-14 sm:pt-10 lg:mt-16">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            {/* BRAND */}
            <div className="w-full text-center lg:w-auto lg:text-left">
              <div className="font-serif text-xl text-white sm:text-2xl">
                Digital Growth Hub
              </div>

              <div className="mt-2 text-[8px] uppercase tracking-[0.22em] text-[#d99a6c]/60 sm:text-[9px] sm:tracking-[0.25em]">
                Grow Brands. Build Futures.
              </div>
            </div>

            {/* FOOTER CREDIT */}
            <div className="flex w-full flex-col items-center text-center lg:w-auto lg:items-end lg:text-right">
              {/* Built With */}
              <div className="whitespace-nowrap text-[8px] uppercase tracking-[0.14em] text-white/30 sm:text-[9px] sm:tracking-[0.2em]">
                Built with{" "}
                <span className="mx-1 text-lg text-[#fffefe] sm:text-xl">
                  ❤️
                </span>{" "}
                in India By
              </div>

              {/* Mahakal Industries */}
              <div className="mt-2 whitespace-nowrap font-serif text-xl font-medium leading-none text-[#d99a6c] sm:text-2xl">
                Mahakal Industries 🔱
              </div>

              {/* Copyright */}
              <div className="mt-4 text-[8px] uppercase tracking-[0.14em] text-white/80 sm:text-[9px] sm:tracking-[0.2em]">
                <div>© 2026 Digital Growth Hub</div>

                <div className="mt-1">
                  All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;