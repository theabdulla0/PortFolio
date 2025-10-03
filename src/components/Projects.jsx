import React, { useEffect, useRef, useState, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Card from "./ui/card"; // Import the Card component
import project1 from "../assets/image.png";

// Base data with GitHub links added
const baseData = [
  {
    image: project1,
    title: "AI Travel Management",
    label: "PROJECT_001",
    description:
      "An intelligent travel management system powered by AI for seamless trip planning.",
    liveLink: "https://example.com/demo1",
    githubLink: "https://github.com/username/ai-travel",
    tech: ["React", "Node.js", "AI/ML"],
  },
  {
    image: "https://placehold.co/1200x800/111111/FFF?text=Noirve",
    title: "Noirve",
    label: "PROJECT_002",
    description:
      "A modern web experience with stunning visual effects and animations.",
    liveLink: "https://example.com/demo2",
    githubLink: "https://github.com/username/noirve",
    tech: ["Vue", "Python", "WebGL"],
  },
  {
    image: "https://placehold.co/1200x800/181818/FFF?text=Pulse",
    title: "Pulse",
    label: "PROJECT_003",
    description:
      "Real-time data visualization platform with interactive 3D graphics.",
    liveLink: "https://example.com/demo3",
    githubLink: "https://github.com/username/pulse",
    tech: ["Next.js", "Three.js", "GSAP"],
  },
  {
    image: "https://placehold.co/1200x800/0f0f0f/FFF?text=Sentinel",
    title: "Sentinel",
    label: "PROJECT_004",
    description:
      "Advanced monitoring and analytics dashboard for modern applications.",
    liveLink: "https://example.com/demo4",
    githubLink: "https://github.com/username/sentinel",
    tech: ["Angular", "D3.js", "WebRTC"],
  },
];

const pad2 = (n) => String(n).padStart(2, "0");

const Projects = ({ sectionRef }) => {
  // Build a 3x dataset so we can loop and recenter without a visible jump
  const blockCount = 3;
  const data = useMemo(
    () => Array.from({ length: blockCount }, () => baseData).flat(),
    []
  );
  const baseLen = baseData.length;
  const midOffset = baseLen; // middle block starts here

  const trackRef = useRef(null);
  const [positions, setPositions] = useState([]);
  const [current, setCurrent] = useState(0); // logical index 0..baseLen-1
  const isScrollingRef = useRef(false); // Flag to prevent infinite loop
  const scrollTimeoutRef = useRef(null);

  // Measure card positions
  const measure = () => {
    if (!trackRef.current) return;
    const cards = Array.from(trackRef.current.querySelectorAll("[data-card]"));
    setPositions(cards.map((el) => el.offsetLeft));
  };

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    const onLoad = () => measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", onLoad);
      ro.disconnect();
    };
  }, []);

  // After measure, jump to the middle block (logical index 0)
  useEffect(() => {
    if (!trackRef.current || positions.length === 0) return;
    const phys = midOffset; // middle block, first card
    trackRef.current.scrollLeft = positions[phys] ?? 0; // instant, no smooth
    setCurrent(0);
  }, [positions]);

  // Map physical index (0..data.length-1) to logical index (0..baseLen-1)
  const physToLogical = (phys) => ((phys % baseLen) + baseLen) % baseLen;

  // Find nearest physical index to scrollLeft
  const nearestPhysicalIndex = (left) => {
    if (positions.length === 0) return 0;
    let idx = 0;
    let min = Infinity;
    for (let i = 0; i < positions.length; i++) {
      const d = Math.abs(positions[i] - left);
      if (d < min) {
        min = d;
        idx = i;
      }
    }
    return idx;
  };

  // Keep logical current in sync; recenter to middle block if scrolled near edges
  const onScroll = () => {
    if (!trackRef.current || positions.length === 0) return;

    // Clear any existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const left = trackRef.current.scrollLeft;
    const phys = nearestPhysicalIndex(left);
    const logical = physToLogical(phys);
    setCurrent(logical);

    // Only recenter if not already scrolling programmatically
    if (!isScrollingRef.current) {
      // If not in middle block, schedule a jump to equivalent card in the middle block
      if (phys < baseLen || phys >= baseLen * 2) {
        scrollTimeoutRef.current = setTimeout(() => {
          if (!trackRef.current) return;
          const physMid = midOffset + logical;
          isScrollingRef.current = true;
          trackRef.current.scrollLeft = positions[physMid] ?? left;

          // Reset flag after a brief delay
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 50);
        }, 150); // Small delay to allow natural scrolling to settle
      }
    }
  };

  const goToLogical = (logical) => {
    if (!trackRef.current || positions.length === 0) return;

    // Clear any pending scroll timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const wrapped = ((logical % baseLen) + baseLen) % baseLen;
    const physMid = midOffset + wrapped;
    isScrollingRef.current = true;

    trackRef.current.scrollTo({
      left: positions[physMid] ?? 0,
      behavior: "smooth",
    });

    setCurrent(wrapped);

    // Reset flag after animation completes
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 500);
  };

  const prev = () => goToLogical(current - 1);
  const next = () => goToLogical(current + 1);

  return (
    <section ref={sectionRef} className="w-full relative">
      <style>{`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `}</style>

      <div className="container mx-auto max-w-7xl px-4 xs:px-5 sm:px-6 py-10 xs:py-12 sm:py-16 md:py-20 md:px-14">
        {/* Header / Controls - Fully Responsive */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col xs:flex-row items-start xs:items-end justify-between gap-4">
            {/* Top row on mobile - Counter and Navigation */}
            <div className="flex items-center justify-between w-full xs:w-auto xs:justify-start gap-4 xs:gap-6">
              {/* Counter */}
              <div className="font-mono text-xs xs:text-sm sm:text-base tracking-widest flex items-center gap-1 xs:gap-2">
                <span className="text-gray-500 dark:text-gray-400">[</span>
                <span className="text-gray-900 dark:text-gray-100 font-semibold">
                  {pad2(current + 1)}
                </span>
                <span className="text-gray-500 dark:text-gray-400">/</span>
                <span className="text-gray-700 dark:text-gray-300">
                  {pad2(baseLen)}
                </span>
                <span className="text-gray-500 dark:text-gray-400">]</span>
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center gap-2 xs:gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className="inline-flex h-8 w-8 xs:h-9 xs:w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 transition-colors duration-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5 xs:h-4 xs:w-4 text-gray-700 dark:text-gray-300" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className="inline-flex h-8 w-8 xs:h-9 xs:w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 transition-colors duration-200"
                >
                  <ArrowRight className="h-3.5 w-3.5 xs:h-4 xs:w-4 text-gray-700 dark:text-gray-300" />
                </button>
              </div>
            </div>

            {/* Right side - CTA */}
            <div className="flex flex-col items-start xs:items-end w-full xs:w-auto">
              <div className="font-mono text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-[0.2em] xs:tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-1.5 xs:mb-2">
                Projects Collection
              </div>
              <a
                href="#experiments"
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-1.5 xs:px-4 xs:py-2 font-mono text-[10px] xs:text-xs sm:text-sm uppercase tracking-wider text-gray-700 dark:text-gray-300 transition-colors duration-200 w-full xs:w-auto"
              >
                View All
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Horizontal scroller (looping) - Responsive gaps */}
        <div className="relative mt-6 xs:mt-8 group">
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="hide-scrollbar flex snap-x snap-mandatory gap-3 xs:gap-4 sm:gap-5 md:gap-6 overflow-x-auto pb-2 xs:pb-3 sm:pb-4"
            style={{
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitScrollbar: { display: "none" },
            }}
          >
            {data.map((p, i) => {
              const logicalIndex = i % baseLen;
              const isActive = logicalIndex === current;

              return (
                <Card
                  key={`${p.title}-${i}`}
                  project={p}
                  index={i}
                  isActive={isActive}
                  logicalIndex={logicalIndex}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
