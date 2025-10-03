import React from "react";
import { Button } from "./ui/button";
import SplitText from "./ui/SplitText";
import me from "../assets/profile.png";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";


// The skills list is already perfect for a MERN developer.
const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "GSAP",
  "Framer Motion",
  "Tailwind CSS",
  "shadcn/ui",
  "Vite",
];

const About = () => {
  return (
    <section id="about" className="relative px-6 py-20 md:py-28">
      {/* subtle background grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(90deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px),repeating-linear-gradient(0deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px)]" />
      </div>

      <div className="container mx-auto max-w-7xl">
        {/* The main grid stacks on mobile and becomes a two-column layout on medium screens and up */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-12">
          {/* LEFT: Image */}
          <div className="md:col-span-5">
            <div className="flex justify-center md:justify-start">
              <div className="relative w-full max-w-sm md:w-[400px] aspect-[6/5.5]">
                {/* side label */}
                <span className="pointer-events-none absolute -left-6 bottom-12 text-[10px] md:text-xs tracking-[0.2em] text-muted-foreground [writing-mode:vertical-rl] rotate-180 font-mono">
                  ABOUT_IMG
                </span>

                <div className="absolute inset-0 border border-border bg-card overflow-visible">
                  <span
                    aria-hidden
                    className="absolute -top-px right-14 h-4 w-4 rotate-45 bg-background border-t border-l border-border"
                  />
                  <span
                    aria-hidden
                    className="absolute -bottom-px left-14 h-4 w-4 rotate-45 bg-background border-b border-r border-border"
                  />
                  <img
                    src={me}
                    alt="Abdulla portrait"
                    className="absolute inset-0 h-full w-full object-cover select-none"
                    draggable="false"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Text content */}
          <div className="md:col-span-7">
            {/* heading */}
            <div className="mb-6">
              <SplitText
                text="Why partner with me?"
                tag="h2"
                className="uppercase font-extrabold tracking-tight text-5xl sm:text-6xl md:text-7xl leading-[0.9]"
                splitType="chars"
                delay={35}
                duration={0.6}
                ease="power3.out"
                threshold={0.12}
                rootMargin="-120px"
                textAlign="left"
              />
            </div>

            {/* divider row */}
            <div className="flex items-center gap-3 mb-6">
              <span aria-hidden className="text-lg">
                ✶
              </span>
              <div className="h-px bg-border flex-1" />
              <span className="text-xs md:text-sm font-mono uppercase tracking-wider text-foreground">
                Full-Stack Developer
              </span>
            </div>

            {/* vertical rule and body */}
            <div className="relative">
              {/* Responsive vertical line */}
              <span
                aria-hidden
                className="absolute left-[6px] md:left-[8px] top-0 bottom-0 w-px bg-border"
              />
              {/* Responsive padding to give mobile more space */}
              <div className="pl-8 md:pl-10 space-y-5">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  I'm Abdulla, a creative full-stack developer specializing in
                  the MERN stack. I build end-to-end web applications with a
                  focus on performant backends and crisp, intuitive user
                  interfaces. I love crafting robust APIs, managing databases,
                  and bringing it all together with clean, scalable front-end
                  code.
                </p>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  My philosophy is to build with purpose. Whether it's designing
                  a MongoDB schema, writing efficient Express middleware, or
                  creating delightful animations with React, I strive for
                  quality and maintainability. I care about creating seamless
                  user experiences powered by solid technical foundations.
                </p>

                {/* quick stats - updated to be more full-stack focused */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-md border border-border p-4">
                    <div className="text-3xl font-extrabold">3+</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Years Experience
                    </div>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <div className="text-3xl font-extrabold">25+</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Projects Shipped
                    </div>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <div className="text-3xl font-extrabold">15+</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      REST APIs Built
                    </div>
                  </div>
                </div>

                {/* skills */}
                <div className="pt-4">
                  <div className="text-sm font-mono uppercase tracking-wider mb-3">
                    Skills & Tools
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* actions - flex-wrap ensures buttons stack on small screens */}
                <div className="pt-6 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    asChild
                    className="group relative overflow-hidden rounded-md bg-yellow-300 text-black font-mono transition-all duration-300 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-300/50 hover:-translate-y-0.5"
                  >
                    <a href="#project" className="relative z-10">
                      <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative">Projects</span>
                    </a>
                  </Button>
                  <Button 
                    asChild 
                    size="lg" 
                    className="font-mono transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <a href="#contact">Contact me</a>
                  </Button>
                </div>
              </div>
            </div>
            {/* /body */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;