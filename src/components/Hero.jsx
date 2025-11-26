import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import me from "../assets/profile.png";
import SplitText from "./ui/SplitText";
import { Download } from "lucide-react";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";

// Delay before showing the rest of content - 1.2s feels smooth after the name animation
const REST_REVEAL_DELAY = 1200;

const Hero = () => {
  const [showRest, setShowRest] = useState(false);
  
  // Resume stored on Google Drive - easier to update than hosting locally
  const GOOGLE_DRIVE_FILE_ID = "14N4KVv11AzPEdtiS5uq_-_bjk8CEHumh";

  const GOOGLE_DRIVE_VIEW_LINK = `https://drive.google.com/file/d/${GOOGLE_DRIVE_FILE_ID}/view?usp=sharing`;
  const GOOGLE_DRIVE_DOWNLOAD_LINK = `https://drive.google.com/uc?export=download&id=${GOOGLE_DRIVE_FILE_ID}`;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const t = setTimeout(
      () => setShowRest(true),
      prefersReduced ? 0 : REST_REVEAL_DELAY
    );
    return () => clearTimeout(t);
  }, []);

  // Opens resume in new tab AND triggers download - best UX I found
  const handleResumeDownload = () => {
    window.open(GOOGLE_DRIVE_VIEW_LINK, "_blank");

    setTimeout(() => {
      const link = document.createElement("a");
      link.href = GOOGLE_DRIVE_DOWNLOAD_LINK;
      link.download = "Abdulla_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 100);
  };

  const restClass =
    (showRest
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-2 pointer-events-none") +
    " transition-all duration-700 ease-out";

  return (
    <section
      id="hero"
      className="relative min-h-[88svh] md:min-h-screen flex items-center px-6 pt-24 md:pt-28 overflow-hidden isolate"
    >
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.05] bg-[repeating-linear-gradient(90deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px),repeating-linear-gradient(0deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px)]" />
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-10 md:gap-y-0">
          {/* LEFT COLUMN: Image with title centered above (outside border) */}
          <div className="md:col-span-5">
            <div className="flex mt-15 md:mt-10 md:ml-20 ml-0 justify-center md:justify-start">
              {/* Aspect container (relative anchor) */}
              <div className="relative w-full mt-20 max-w-[380px] sm:max-w-[520px] md:w-[370px] aspect-[6/5.5]">
                {/* "Hi, I'm Abdulla" centered above the frame, outside border */}
                <div className="absolute -top-6 sm:-top-8 md:-top-7 inset-x-0 z-20 flex justify-center pointer-events-none">
                  <SplitText
                    text="Hi, I'm Abdulla"
                    tag="p"
                    className="font-mono text-lg sm:text-xl md:text-2xl text-foreground whitespace-nowrap leading-none"
                    splitType="chars"
                    delay={20}
                    duration={0.5}
                    ease="power3.out"
                    threshold={0.15}
                    rootMargin="-120px"
                    textAlign="center"
                    onComplete={() => setShowRest(true)}
                  />
                </div>

                {/* Frame + Image (reveals after intro) */}
                <div
                  className={`absolute inset-0 ${restClass}`}
                  aria-hidden={!showRest}
                >
                  {/* Vertical side label (outside the frame) */}
                  <span className="pointer-events-none absolute -left-6 bottom-12 text-[10px] md:text-xs tracking-[0.2em] text-muted-foreground [writing-mode:vertical-rl] rotate-180 font-mono">
                    IMAGE_459
                  </span>

                  {/* Frame container */}
                  <div className="absolute inset-0 border border-border  bg-card overflow-visible">
                    {/* Top-right notch (cut) */}
                    <span
                      aria-hidden
                      className="absolute -top-px right-14 h-4 w-4 rotate-45 bg-background border-t border-l border-border"
                    />
                    {/* Bottom-left bevel */}
                    <span
                      aria-hidden
                      className="absolute -bottom-px left-14 h-4 w-4 rotate-45 bg-background border-b border-r border-border"
                    />
                    {/* Image */}
                    <img
                      src={me}
                      alt="Portrait of Abdulla"
                      className="absolute inset-0 h-full w-full object-cover select-none"
                      draggable="false"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="md:col-span-7 flex flex-col justify-between">
            {/* Big headings + content block (reveals after intro) */}
            <div className={restClass} aria-hidden={!showRest}>
              {/* Unified stacked headline */}
              <div className="leading-[0.85] text-left">
                <SplitText
                  text="CREATIVE"
                  tag="h2"
                  className="uppercase font-extrabold tracking-tight block text-[18vw] sm:text-[14vw] md:text-[11vw] xl:text-[9.5vw]"
                  splitType="chars"
                  delay={40}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.12}
                  rootMargin="-120px"
                  textAlign="left"
                />
                <SplitText
                  text="FULL STACK"
                  tag="h2"
                  className="uppercase font-extrabold tracking-tight block text-[16vw] sm:text-[12vw] md:text-[10vw] xl:text-[8.8vw] md:-mt-[0.06em]"
                  splitType="chars"
                  delay={40}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.12}
                  rootMargin="-120px"
                  textAlign="left"
                />
                <SplitText
                  text="DEVELOPER"
                  tag="h2"
                  className="uppercase font-extrabold tracking-tight block text-[16vw] sm:text-[10vw] md:text-[11vw] xl:text-[9.5vw] md:-mt-[0.06em]"
                  splitType="chars"
                  delay={40}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.12}
                  rootMargin="-120px"
                  textAlign="left"
                />
              </div>

              {/* Content block */}
              <div className="relative mt-8 w-full md:w-[40vw] rounded-md p-5 sm:p-6 md:p-8 overflow-hidden">
                {/* Top Divider Row */}
                <div className="flex w-full items-center">
                  <span aria-hidden className="text-lg mr-3 shrink-0">
                    ✶
                  </span>
                  <div className="h-px bg-gray-700 flex-1" />
                  <span className="ml-3 text-xs sm:text-sm font-mono uppercase tracking-wider whitespace-nowrap">
                    FULL STACK DEVELOPER
                  </span>
                </div>

                {/* Vertical line */}
                <span
                  aria-hidden
                  className="absolute left-4 sm:left-6 md:left-10 top-[3.25rem] sm:top-[3.5rem] md:top-[3.75rem] bottom-5 w-px bg-gray-700"
                />

                {/* Body */}
                <div className="pt-6 pl-12 sm:pl-16 md:pl-24">
                  <p className="font-mono text-base leading-relaxed">
                    As a full‑stack developer, I design and build end‑to‑end web
                    applications. My focus is speed, scalability, and giving
                    your team complete control
                  </p>

                  <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
                    <Button
                      size="lg"
                      asChild
                      className="group rounded-md bg-yellow-300 text-black hover:bg-yellow-300/90 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-300/50 hover:-translate-y-0.5"
                    >
                      <a href="#contact" className="font-mono">
                        <BinaryTextAuto text="Get in touch" />
                      </a>
                    </Button>

                    <Button
                      size="lg"
                      variant="ghost"
                      className="group rounded-md border hover:text-black border-gray-700 bg-transparent hover:bg-yellow-300 hover:border-amber-300 transition-all duration-300 hover:-translate-y-0.5"
                      onClick={handleResumeDownload}
                    >
                      <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                      <span className="font-mono">
                        {" "}
                        <BinaryTextAuto text="Resume" />
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            {/* END right reveal */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
