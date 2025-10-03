import React, { useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import Switch from "./ui/Switch";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll progress bar + sticky bg behavior
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (y / docHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = ["hero", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-50% 0px", threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close with ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) handleCloseMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  // Navbar entrance + subtle icon float
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      ".navbar",
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        ".nav-logo",
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        ".nav-link",
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        ".nav-button",
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      );

    gsap.to(".logo-icon", {
      y: -2,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  // OPEN animation (slide in from right) - smoother
  useGSAP(() => {
    if (mobileMenuOpen) {
      gsap.set(".mobile-menu-container", {
        autoAlpha: 1,
        visibility: "visible",
      });
      const tl = gsap.timeline();
      tl.fromTo(
        ".mobile-menu-panel",
        { x: "100%" },
        { x: "0%", duration: 0.65, ease: "expo.inOut" }
      ).fromTo(
        ".mobile-link",
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out" },
        "-=0.15"
      );
    }
  }, [mobileMenuOpen]);

  // CLOSE animation (slide out to right) - smoother
  const handleCloseMenu = () => {
    const tl = gsap.timeline({ onComplete: () => setMobileMenuOpen(false) });
    tl.to(".mobile-link", {
      x: 24,
      opacity: 0,
      duration: 0.25,
      stagger: { from: "end", amount: 0.15 },
      ease: "power2.in",
    })
      .to(
        ".mobile-menu-panel",
        { x: "100%", duration: 0.6, ease: "expo.inOut" },
        "-=0.05"
      )
      .set(".mobile-menu-container", { autoAlpha: 0, visibility: "hidden" });
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth" });
    if (mobileMenuOpen) handleCloseMenu();
  };

  const navLinks = [
    { name: "About", id: "hero" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-muted/10">
        <div
          className="h-full bg-foreground transition-all duration-200"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        role="navigation"
        aria-label="Main navigation"
        className={cn(
          "navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "bg-background shadow-sm" : "bg-background"
        )}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              className="nav-logo flex items-center gap-3 cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
              onClick={() => scrollToSection("hero")}
              aria-label="Go to top"
            >
              <Terminal className="logo-icon h-6 w-6 transition-transform group-hover:scale-110 text-foreground" />
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold tracking-tight text-foreground">
                  <BinaryTextAuto text="<Abdulla/>" />
                </span>
                <span className="text-xs opacity-60">
                  <BinaryTextAuto text="developer" />
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={cn(
                      "nav-link relative px-3 py-2 rounded-md transition-colors duration-300 outline-none group",
                      "text-sm font-medium",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                      "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    )}
                  >
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-foreground" />
                    )}
                    <span className="relative inline-block">
                      <BinaryTextAuto text={link.name.toUpperCase()} />
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px bg-foreground transition-all duration-300",
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        )}
                      />
                    </span>
                  </button>
                );
              })}
              <div className="nav-button">
                <Switch />
              </div>
              <Button
                variant="default"
                className="nav-button font-mono text-sm"
                onClick={() => scrollToSection("contact")}
              >
                <BinaryTextAuto text="HIRE ME" />
              </Button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="md:hidden flex items-center gap-3">
              <Switch />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
      </nav>

      {/* Mobile Menu - 70% width, solid yellow, smooth */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="mobile-menu-container fixed inset-0 z-[70] md:hidden invisible"
        >
          {/* Slide-in panel (70% width) */}
          <div
            className="mobile-menu-panel absolute top-0 right-0 h-full w-[70%] bg-yellow-300 text-neutral-900 p-8 pt-12 flex flex-col overflow-y-auto"
            style={{ willChange: "transform" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
              <span className="font-mono text-base">Navigation</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                onClick={handleCloseMenu}
                className="rounded-full"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>

            {/* Links - bigger and touch-friendly */}
            <div className="grid gap-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={cn(
                      "mobile-link w-full text-left rounded-xl px-5 py-4 font-mono",
                      "text-xl font-semibold transition-colors",
                      isActive
                        ? "bg-neutral-900 text-yellow-100"
                        : "hover:bg-neutral-900/10"
                    )}
                  >
                    {isActive && (
                      <span className="mr-2 align-middle">&gt;</span>
                    )}
                    {link.name.toUpperCase()}
                  </button>
                );
              })}

              {/* CTA */}
              <Button
                variant="default"
                className="mt-6 w-full py-6 text-lg font-mono"
                onClick={() => scrollToSection("contact")}
              >
                <BinaryTextAuto text="GET IN TOUCH" />
              </Button>
            </div>

            {/* Footer (optional) */}
            <div className="mt-auto pt-8 text-sm opacity-70 font-mono">
              Press ESC or tap close to dismiss
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
