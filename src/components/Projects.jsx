// Projects showcase component
// Implements infinite carousel with GSAP animations
// The carousel logic was tricky to get right - had to implement triple buffering for smooth infinite scroll

import React, { useEffect, useRef, useState, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import pet_care from "../assets/petcare.mp4";
import ai_travel from "../assets/AITravel.mp4";
import fleet from "../assets/fleet.mp4";
import QuizGame from "../assets/QuizGame.mp4";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// My project portfolio - keeping this as a const array for easy updates
// TODO: Maybe move this to a separate data file later?
const baseData = [
  {
    id: 1,
    image: ai_travel,
    mediaType: "video",
    title: "AI Travel Management",
    label: "PROJECT_001",
    description:
      "An intelligent travel management system powered by AI for seamless trip planning.",
    liveLink: "https://ai-travel-management-five.vercel.app",
    githubLink: "https://github.com/theabdulla0/AI-Travel-Management.git",
    tags: [
      "React.js",
      "Next.js",
      "express.js",
      "MongoDB",
      "TailwindCSS",
      "shadcn",
      "aceternity",
      "Gemini",
    ],
  },
  {
    id: 2,
    image: pet_care,
    mediaType: "video",
    title: "Pet Care Platform",
    label: "PROJECT_002",
    description:
      "A comprehensive pet care management system with appointment booking and health tracking.",
    liveLink: "https://pet-care-ixun.vercel.app/",
    githubLink: "https://github.com/theabdulla0/PetCare",
    tags: ["React.js", "express.js", "MongoDB", "JWT", "bcrypt", "TailwindCSS"],
  },
  {
    id: 3,
    image: fleet,
    mediaType: "video",
    title: "Fleet Management",
    label: "PROJECT_003",
    description:
      "A robust system for managing vehicles, trips, and drivers with real-time updates.",
    liveLink: "https://fleet-management-lake.vercel.app",
    githubLink: "https://github.com/theabdulla0/FleetManagement",
    tags: ["React.js", "express.js", "MongoDB", "JWT", "bcrypt", "TailwindCSS"],
  },
  {
    id:4,
    image:QuizGame,
    mediaType:"video",
    title:"Quiz Game",
    label:"PROJECT_004",
    description:"React + shadcn/ui quiz app: test coding skills, track progress, get instant feedback",
    liveLink:"https://quiz-game-six-alpha.vercel.app/",
    githubLink:"https://github.com/theabdulla0/Quiz-Game.git",
    tags:[
      "React.js",
      "express.js",
      "MongoDB",
      "JWT",
      "bcrypt",
      "TailwindCSS",
      "shadcn",
    ]
  }
];

// Simple helper to format numbers like "01", "02" etc - keeps the counter looking clean
const pad2 = (n) => String(n).padStart(2, "0");

const Projects = ({ sectionRef }) => {
  // Creating 3 copies of projects for infinite scroll effect
  // This gives us prev-current-next blocks to loop seamlessly
  const blockCount = 3;
  const data = useMemo(
    () => Array.from({ length: blockCount }, () => baseData).flat(),
    []
  );
  const baseLen = baseData.length;
  const midOffset = baseLen; // start position in middle block

  const trackRef = useRef(null);
  const [positions, setPositions] = useState([]);
  const [current, setCurrent] = useState(0);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  // GSAP animations for entrance effects
  // Spent some time tweaking the delays and stagger values to get the right feel
  useGSAP(() => {
    // Fade in the section header first
    gsap.fromTo(
      ".project-header",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 80%",
          once: true,
        },
      }
    );

    // Animate the divider lines
    gsap.fromTo(
      ".project-divider",
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#projects",
          start: "top 80%",
          once: true,
        },
      }
    );

    // Animate controls
    gsap.fromTo(
      ".project-controls",
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 80%",
          once: true,
        },
      }
    );

    // Animate project cards on initial load
    gsap.fromTo(
      "[data-card]",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".project-carousel",
          start: "top 85%",
          once: true,
        },
      }
    );
  }, []);

  // Measure card positions for smooth scrolling
  // Need to recalculate on resize since card widths can change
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

  useEffect(() => {
    if (!trackRef.current || positions.length === 0) return;
    const phys = midOffset;
    trackRef.current.scrollLeft = positions[phys] ?? 0;
    setCurrent(0);
  }, [positions]);

  const physToLogical = (phys) => ((phys % baseLen) + baseLen) % baseLen;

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

  const onScroll = () => {
    if (!trackRef.current || positions.length === 0) return;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const left = trackRef.current.scrollLeft;
    const phys = nearestPhysicalIndex(left);
    const logical = physToLogical(phys);
    setCurrent(logical);

    // This is the magic that makes infinite scroll work -
    // when user scrolls to edge blocks, we snap them back to middle block

    if (!isScrollingRef.current) {
      if (phys < baseLen || phys >= baseLen * 2) {
        // 150ms delay feels right - not too jumpy, not too slow
        scrollTimeoutRef.current = setTimeout(() => {
          if (!trackRef.current) return;
          const physMid = midOffset + logical;
          isScrollingRef.current = true;
          trackRef.current.scrollLeft = positions[physMid] ?? left;
          setTimeout(() => {
            isScrollingRef.current = false;
          }, 50);
        }, 150);
      }
    }
  };

  const goToLogical = (logical) => {
    if (!trackRef.current || positions.length === 0) return;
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
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 500);
  };

  const prev = () => goToLogical(current - 1);
  const next = () => goToLogical(current + 1);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full relative py-20 md:py-28"
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Background grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(90deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px),repeating-linear-gradient(0deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px)]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 xs:px-5 sm:px-6 py-10 xs:py-12 sm:py-16 md:py-20 md:px-14">
        {/* Header Section */}
        <div className="text-center mb-12 project-header">
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-4">
            Featured Projects
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px bg-border flex-1 max-w-xs project-divider origin-left" />
            <span className="text-xs md:text-sm font-mono uppercase tracking-wider text-foreground px-3">
              Recent Work
            </span>
            <div className="h-px bg-border flex-1 max-w-xs project-divider origin-right" />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-3 sm:gap-4 project-controls">
          <div className="flex flex-col xs:flex-row items-start xs:items-end justify-between gap-4">
            <div className="flex items-center justify-between w-full xs:w-auto xs:justify-start gap-4 xs:gap-6">
              <div className="font-mono text-xs xs:text-sm sm:text-base tracking-widest flex items-center gap-1 xs:gap-2">
                <span className="text-muted-foreground">[</span>
                <span className="text-yellow-300 font-semibold">
                  {pad2(current + 1)}
                </span>
                <span className="text-muted-foreground">/</span>
                <span className="text-foreground">{pad2(baseLen)}</span>
                <span className="text-muted-foreground">]</span>
              </div>
              <div className="flex items-center gap-2 xs:gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className="inline-flex h-8 w-8 xs:h-9 xs:w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-border hover:bg-accent transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5 xs:h-4 xs:w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className="inline-flex h-8 w-8 xs:h-9 xs:w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-border hover:bg-accent transition-colors"
                >
                  <ArrowRight className="h-3.5 w-3.5 xs:h-4 xs:w-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-col items-start xs:items-end w-full xs:w-auto">
              <div className="font-mono text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-[0.2em] xs:tracking-[0.25em] text-muted-foreground mb-1.5 xs:mb-2">
                Projects Collection
              </div>
            </div>
          </div>
          <div className="h-px w-full bg-border" />
        </div>

        {/* Horizontal scroller (looping) */}
        <div className="relative mt-6 xs:mt-8 project-carousel">
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="hide-scrollbar flex snap-x snap-mandatory gap-6 md:gap-8 overflow-x-auto pb-4"
          >
            {data.map((project, i) => {
              const logicalIndex = i % baseLen;
              const isActive = logicalIndex === current;

              return (
                <div
                  key={`${project.title}-${i}`}
                  data-card
                  className={`flex-shrink-0 w-[85vw] xs:w-[75vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] xl:w-[30vw] ${
                    isActive ? "active-card" : ""
                  }`}
                >
                  <ProjectCard project={project} isActive={isActive} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {baseData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToLogical(index)}
              className={`h-2 transition-all duration-300 rounded-full ${
                index === current
                  ? "w-8 bg-yellow-300"
                  : "w-2 bg-border hover:bg-foreground/30"
              }`}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
