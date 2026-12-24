import { useEffect, useRef, useState } from "react";

function Work() {
  const videos = [
    {
      title: "Social Media Campaign",
      category: "Social Media Marketing",
      business: "Satnam Plywood And Hardware",
      src: "/videos/video-01.mov",
    },
    {
      title: "Brand Promotion",
      category: "Digital Marketing",
      business: "Laxmi Crate Industries",
      src: "/videos/video-02.mp4",
    },
    {
      title: "Business Growth Content",
      category: "Content Strategy",
      business: "Waheguru Mobiles",
      src: "/videos/video-03.mp4",
    },
    {
      title: "Digital Brand Presence",
      category: "Brand Growth",
      business: "Excelsior English Academy",
      src: "/videos/video-04.mp4",
    },
     {
      title: "Brand Promotion",
      category: "Brand Growth",
      business: "Laxmi Tomato Bhandar",
      src: "/videos/video-05.mp4",
    },
     {
      title: "Business Growth Content",
      category: "Content Strategy",
      business: "Shivai Dental Clinic",
      src: "/videos/video-06.mp4",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef(null);

  const currentVideo = videos[currentIndex];

  const goToNext = () => {
    setCurrentIndex((previous) =>
      previous === videos.length - 1 ? 0 : previous + 1
    );
    setIsPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((previous) =>
      previous === 0 ? videos.length - 1 : previous - 1
    );
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!videoRef.current) return;

    videoRef.current.load();

    if (isPlaying) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [currentIndex]);

  const handlePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#080808] py-12 sm:py-16 lg:py-20"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[550px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9b5de5]/[0.055] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[350px] w-[350px] rounded-full bg-[#d99a6c]/[0.045] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 lg:mb-20">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d99a6c] sm:w-12" />

            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d99a6c] sm:text-xs">
              Selected Work
            </span>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d99a6c] sm:w-12" />
          </div>

          <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Work that creates
            <span className="block text-white/40">
              meaningful growth.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
            A look at some of the content and digital marketing work created
            for growing businesses.
          </p>
        </div>

        {/* Video Showcase */}
        <div className="mx-auto max-w-6xl">

          <div className="flex items-center justify-center gap-3 sm:gap-6 lg:gap-10">

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous video"
              className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.025] text-white/50 transition-all duration-300 hover:-translate-x-1 hover:border-[#d99a6c]/40 hover:bg-white/[0.06] hover:text-white sm:h-14 sm:w-14"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Video Card */}
            <div className="min-w-0 flex-1">

              <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#101012] shadow-2xl shadow-black/30 sm:rounded-[2rem]">

                {/* Video */}
                <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-black">

                  <video
                    ref={videoRef}
                    key={currentVideo.src}
                    src={currentVideo.src}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={handleVideoEnded}
                    className="h-full w-full object-contain"
                  >
                    Your browser does not support the video tag.
                  </video>

                  {/* Center Play Button */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={handlePlay}
                      aria-label="Play video"
                      className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#9b5de5]/80 sm:h-20 sm:w-20"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                      >
                        <path d="M8 5.5v13L19 12 8 5.5Z" />
                      </svg>
                    </button>
                  )}

                  {/* Subtle top gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent"
                  />
                </div>

                {/* Video Information */}
                <div className="border-t border-white/[0.07] px-5 py-5 sm:px-7 sm:py-6 lg:px-8">

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                    <div className="min-w-0">

                      <div className="mb-3 flex items-center gap-3">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d99a6c] shadow-[0_0_10px_rgba(217,154,108,0.7)]" />

                        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/35">
                          {currentVideo.category}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl leading-tight text-white sm:text-2xl lg:text-3xl">
                        {currentVideo.title}
                      </h3>

                      <p className="mt-2 text-xs text-white/35 sm:text-sm">
                        Created for{" "}
                        <span className="text-white/65">
                          {currentVideo.business}
                        </span>
                      </p>
                    </div>

                    {/* Video Number */}
                    <div className="shrink-0 text-right">
                      <span className="font-serif text-3xl text-white/10 sm:text-4xl">
                        {String(currentIndex + 1).padStart(2, "0")}
                      </span>

                      <span className="ml-2 text-[9px] uppercase tracking-[0.2em] text-white/20">
                        / {String(videos.length).padStart(2, "0")}
                      </span>
                    </div>

                  </div>
                </div>

                {/* Hover Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-[#9b5de5]/10 blur-[90px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

              </div>
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next video"
              className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.025] text-white/50 transition-all duration-300 hover:translate-x-1 hover:border-[#d99a6c]/40 hover:bg-white/[0.06] hover:text-white sm:h-14 sm:w-14"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

          </div>

          {/* Video Indicators */}
          <div className="mt-7 flex items-center justify-center gap-2">
            {videos.map((video, index) => (
              <button
                key={video.src}
                type="button"
                onClick={() => {
                  setCurrentIndex(index);
                  setIsPlaying(false);
                }}
                aria-label={`View video ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-[#d99a6c]"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Bottom Text */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 sm:flex-row">
            <span className="text-center text-[9px] uppercase tracking-[0.24em] text-white/20 sm:text-left">
              Real work. Real businesses. Real content.
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em] text-white/20">
              Use arrows to explore
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Work;