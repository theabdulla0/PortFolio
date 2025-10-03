import React, { useState, useMemo } from "react";
import { Atom, Github } from "lucide-react";
import { IoLogoVercel } from "react-icons/io5";
import { FaJs, FaNodeJs } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiNpm,
  SiPostman,
  SiTypescript,
} from "react-icons/si";

const logos = [
  { id: "react", label: "React", Icon: Atom },
  { id: "tailwindcss", label: "Tailwind CSS", Icon: SiTailwindcss },
  { id: "javascript", label: "JavaScript", Icon: FaJs },
  { id: "node", label: "Node.js", Icon: FaNodeJs },
  { id: "express", label: "Express.js", Icon: SiExpress },
  { id: "mongo", label: "MongoDB", Icon: SiMongodb },
  { id: "github", label: "GitHub", Icon: Github },
  { id: "npm", label: "NPM", Icon: SiNpm },
  { id: "vercel", label: "Vercel", Icon: IoLogoVercel },
  { id: "postman", label: "Postman", Icon: SiPostman },
  { id: "vscode", label: "Vscode", Icon: VscVscode },
  { id: "typescript", label: "Typescript", Icon: SiTypescript },
];

const TICKER_TEXT = ["FULL-STACK TOOLKIT", "CLIENT-SIDE & SERVER-SIDE"];

// Single unit of ticker text (short)
const TickerTextUnit = () => {
  const Slashes = () => (
    <span className="mx-6 text-muted-foreground">////////////////////</span>
  );
  return (
    <>
      {TICKER_TEXT.map((text, index) => (
        <React.Fragment key={index}>
          <span className="font-medium">{text}</span>
          <Slashes />
        </React.Fragment>
      ))}
    </>
  );
};

// A wider block that repeats the unit enough times to fill wide screens.
// We render TWO identical blocks inside the track for a perfect 0 -> -50% loop.
const TICKER_REPEAT = 6; // adjust if you use a wider container
const TickerBlock = () => (
  <div className="flex items-center">
    {Array.from({ length: TICKER_REPEAT }).map((_, i) => (
      <div className="flex items-center" key={i}>
        <TickerTextUnit />
      </div>
    ))}
  </div>
);

// Reusable tile for each logo
const LogoTile = ({ item }) => {
  const { Icon, label } = item;
  return (
    <div className="flex shrink-0 items-center justify-center gap-4 px-6 sm:px-8">
      <Icon
        className="text-muted-foreground transition-colors group-hover:text-foreground"
        size={32}
      />
      <span className="text-xl font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
        {label}
      </span>
    </div>
  );
};

/**
 * speed: seconds for one loop
 * direction: 'left' or 'right' for the logo marquee
 */
const TechStackMarquee = ({ speed = 40, direction = "left" }) => {
  const [paused, setPaused] = useState(false);

  // Keyframes tuned for 2x content (0 -> -50% and -50% -> 0)
  const keyframes = useMemo(
    () => `
    @keyframes marquee-left {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes marquee-right {
      from { transform: translateX(-50%); }
      to   { transform: translateX(0); }
    }
    @keyframes line-scroll-ltr {
      from { transform: translateX(-100%); }
      to   { transform: translateX(100%); }
    }
    @keyframes line-scroll-rtl {
      from { transform: translateX(100%); }
      to   { transform: translateX(-100%); }
    }
  `,
    []
  );

  return (
    <section id="tech-stack" className="bg-background py-12 sm:py-16">
      <style>{keyframes}</style>
      <div className="container mx-auto">
        {/* Top Ticker (left) */}
        <div className="relative overflow-hidden whitespace-nowrap border-y border-border py-2.5 font-mono text-sm uppercase text-muted-foreground">
          <div
            className="flex w-max items-center"
            style={{ animation: `marquee-left ${speed}s linear infinite` }}
          >
            {/* Two identical wide blocks -> no gap on refresh */}
            <TickerBlock />
            <div className="flex items-center" aria-hidden="true">
              <TickerBlock />
            </div>
          </div>

          {/* Scanner lines */}
          <div
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            style={{ animation: "line-scroll-ltr 8s linear infinite" }}
          />
          <div
            className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"
            style={{ animation: "line-scroll-rtl 10s linear infinite 1s" }}
          />
        </div>

        {/* Logo Scroller */}
        <div
          className="group relative my-10 flex overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex w-max items-center"
            style={{
              animation: `${
                direction === "left" ? "marquee-left" : "marquee-right"
              } ${speed}s linear infinite`,
              animationPlayState: paused ? "paused" : "running",
            }}
          >
            {/* Two copies = seamless at -50% */}
            {logos.map((logo, index) => (
              <LogoTile key={`a-${index}`} item={logo} />
            ))}
            {logos.map((logo, index) => (
              <LogoTile key={`b-${index}`} item={logo} />
            ))}
          </div>
        </div>

        {/* Bottom Ticker (reverse direction) */}
        <div className="relative overflow-hidden whitespace-nowrap border-y border-border py-2.5 font-mono text-sm uppercase text-muted-foreground">
          <div
            className="flex w-max items-center"
            style={{ animation: `marquee-right ${speed}s linear infinite` }}
          >
            {/* Two identical wide blocks -> no gap on refresh */}
            <TickerBlock />
            <div className="flex items-center" aria-hidden="true">
              <TickerBlock />
            </div>
          </div>

          {/* Opposite scanner lines */}
          <div
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"
            style={{ animation: "line-scroll-rtl 12s linear infinite" }}
          />
          <div
            className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            style={{ animation: "line-scroll-ltr 9s linear infinite 0.5s" }}
          />
        </div>
      </div>
    </section>
  );
};

export default TechStackMarquee;
