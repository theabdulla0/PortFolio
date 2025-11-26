import React from "react";
import { Button } from "./ui/button";
import SplitText from "./ui/SplitText";
import me from "../assets/profile.png";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";
import { useTheme } from "./ui/theme-provider";

// My tech stack - these are the tools I'm most comfortable with
// React & Node are my bread and butter, GSAP animations are just fun to work with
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
  const { theme } = useTheme();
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
                    src={`${theme == "light" ? "https://camo.githubusercontent.com/5046cb083418fd1922b7f5990e594c3bb06f5d87e5516cd8839ae0aa48b3aec4/68747470733a2f2f696d616765732e73717561726573706163652d63646e2e636f6d2f636f6e74656e742f76312f3537363966633430316236333162616231616464623261622f313534313538303631313632342d5445363451474b524a4738535741495553374e532f6b6531375a77644742546f6464493870446d34386b506f73776c7a6a53564d4d2d53784f703743563539425a772d7a505067646e346a557756634a45315a7657515578776b6d794578676c4e714770304976544a5a616d574c49327a76595748384b332d735f3479737a63703272795449304871544f6161556f68724938504936465879386339505774426c7141566c555335697a7064634958445a71445976707252715a32395077306f2f636f64696e672d667265616b2e676966" : "https://i.pinimg.com/originals/90/70/32/9070324cdfc07c68d60eed0c39e77573.gif"}  `}
                    alt="coder"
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
            <div className="mb-8">
              <SplitText
                text="About me?"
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

            {/* vertical rule and body */}
            <div className="relative">
              {/* Responsive vertical line */}
              <span
                aria-hidden
                className="absolute left-[6px] md:left-[8px] top-0 bottom-0 w-px bg-gradient-to-b from-border via-border/50 to-transparent"
              />
              {/* Responsive padding to give mobile more space */}
              <div className=" space-y-4">
                {/* Smaller paragraphs */}
                <p className="text-sm md:text-base text-foreground/85 leading-relaxed">
                  I'm Abdulla, a creative full-stack developer specializing in
                  the MERN stack. I build end-to-end web applications with a
                  focus on performant backends and crisp, intuitive user
                  interfaces. I love crafting robust APIs, managing databases,
                  and bringing it all together with clean, scalable front-end
                  code.
                </p>
                <p className="text-sm md:text-base text-foreground/85 leading-relaxed">
                  My philosophy is to build with purpose. Whether it's designing
                  a MongoDB schema, writing efficient Express middleware, or
                  creating delightful animations with React, I strive for
                  quality and maintainability. I care about creating seamless
                  user experiences powered by solid technical foundations.
                </p>

                {/* Some quick stats about my work */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
                  <div className="group rounded-md border border-border p-4 transition-all duration-300 hover:border-foreground/20 hover:shadow-md hover:-translate-y-1">
                    <div className="text-3xl font-extrabold">3+</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Projects
                    </div>
                  </div>

                  {/* Added special hover effect here - it's my favorite stat card */}
                  <div className="group rounded-md border border-border p-4 transition-all duration-300 hover:border-yellow-300/50 hover:shadow-md hover:shadow-yellow-300/20 hover:-translate-y-1 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative">
                      <div className="text-3xl font-extrabold">
                        <BinaryTextAuto text="0+" />
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Projects Shipped
                      </div>
                    </div>
                  </div>

                  <div className="group rounded-md border border-border p-4 transition-all duration-300 hover:border-foreground/20 hover:shadow-md hover:-translate-y-1">
                    <div className="text-3xl font-extrabold">15+</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      REST APIs Built
                    </div>
                  </div>
                </div>

                {/* skills - with hover effects on pills */}
                <div className="pt-4">
                  <div className="text-sm font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="text-yellow-300">◆</span>
                    Skills & Tools
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s, index) => (
                      <span
                        key={s}
                        className="group inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-muted-foreground 
                        transition-all duration-300 hover:border-yellow-300/50 hover:bg-yellow-300/5 hover:text-foreground hover:shadow-sm hover:shadow-yellow-300/20 hover:-translate-y-0.5 cursor-default"
                        style={{
                          animationDelay: `${index * 50}ms`,
                        }}
                      >
                        <span className="relative">
                          <BinaryTextAuto text={s} />
                          <span className="absolute inset-0 blur-sm bg-yellow-300/0 group-hover:bg-yellow-300/20 transition-all duration-300" />
                        </span>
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
                    <a href="#projects" className="relative z-10">
                      {" "}
                      <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative">
                        <BinaryTextAuto text="Projects" />
                      </span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="font-mono transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <a href="#contact">
                      <BinaryTextAuto text="Contact me" />
                    </a>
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
