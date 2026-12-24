import { useEffect, useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show navbar near the top
      if (currentScrollY < 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
        setIsMenuOpen(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Work", href: "#work" },
    { name: "What We Do", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">

        {/* Logo */}
       <a
  href="#home"
  onClick={closeMenu}
  className="group flex items-center gap-3"
>
  <img
    src="/images/Logo.png"
    alt="Digital Growth Hub logo"
    className="h-10 w-auto object-contain brightness-0 invert transition duration-300 group-hover:opacity-80 sm:h-11 lg:h-12"
  />

  <div className="flex min-w-0 flex-col leading-none">

  {/* Brand Name */}
  <div className="font-sans font-semibold tracking-[0.14em] text-white">
    <span className="block text-[11px] sm:text-sm lg:inline lg:text-base">
      DIGITAL
    </span>

    <span className="mt-1 block text-[11px] sm:text-sm lg:ml-2 lg:mt-0 lg:inline lg:text-base">
      GROWTH HUB
    </span>
  </div>

  {/* Certification */}
  <div className="mt-2 flex items-center gap-1.5 whitespace-nowrap text-[8px] font-medium tracking-[0.18em] text-white/55 sm:text-[9px] sm:tracking-[0.22em] lg:text-[10px] lg:tracking-[0.28em]">

    <span
      className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#1DA1F2] sm:h-3.5 sm:w-3.5"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="h-2 w-2 sm:h-2.5 sm:w-2.5"
      >
        <path
          d="M4 8.2 6.8 11 12 5.5"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>

    <span>Certified Digital Marketer</span>

  </div>
</div>
</a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-white/70 transition duration-300 hover:text-white"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#d99a6c] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* CTA */}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-[#e98a9d] to-[#9b5de5] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-500/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-purple-500/25"
          >
            Let&apos;s Work Together
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition hover:bg-white/10 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mx-4 overflow-hidden rounded-2xl border border-white/10 bg-black/90 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "max-h-[500px] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex flex-col p-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3.5 text-sm font-medium text-white/75 transition hover:bg-white/5 hover:text-white"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 rounded-xl bg-gradient-to-r from-[#e98a9d] to-[#9b5de5] px-4 py-3.5 text-center text-sm font-medium text-white"
          >
            Let&apos;s Work Together
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;