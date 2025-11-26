import React, { useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Menu, X, Terminal, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import Switch from "./ui/Switch";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  // Add background blur after scrolling a bit - 50px threshold feels natural
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which section user is viewing - highlights nav link accordingly
  useEffect(() => {
    const sections = ["hero", "about", "projects", "contact"];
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

  // Entrance animation sequence - tweaked the timing to feel smooth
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

    // Subtle floating animation for the terminal icon - adds some life
    gsap.to(".logo-icon", {
      y: -2,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  // Mobile menu slide-in animation - spent time getting this to feel right
  useGSAP(() => {
    if (mobileMenuOpen) {
      gsap.set(".mobile-menu-container", {
        autoAlpha: 1,
        visibility: "visible",
      });
      const tl = gsap.timeline();

      // Fade in backdrop
      tl.fromTo(
        ".mobile-backdrop",
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      )
        // Slide in panel
        .fromTo(
          ".mobile-menu-panel",
          { x: "100%" },
          { x: "0%", duration: 0.5, ease: "expo.out" },
          "-=0.2"
        )
        // Animate content
        .fromTo(
          ".mobile-menu-header",
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
          "-=0.2"
        )
        .fromTo(
          ".mobile-link",
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.3,
            stagger: 0.05,
            ease: "power2.out",
          },
          "-=0.1"
        )
        .fromTo(
          ".mobile-menu-footer",
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" },
          "-=0.1"
        );
    }
  }, [mobileMenuOpen]);

  // CLOSE animation
  const handleCloseMenu = () => {
    const tl = gsap.timeline({ onComplete: () => setMobileMenuOpen(false) });
    tl.to(".mobile-menu-footer", {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    })
      .to(
        ".mobile-link",
        {
          x: 30,
          opacity: 0,
          duration: 0.2,
          stagger: { from: "end", amount: 0.1 },
          ease: "power2.in",
        },
        "-=0.1"
      )
      .to(
        ".mobile-menu-header",
        {
          opacity: 0,
          y: -20,
          duration: 0.2,
          ease: "power2.in",
        },
        "-=0.1"
      )
      .to(
        ".mobile-menu-panel",
        { x: "100%", duration: 0.4, ease: "expo.in" },
        "-=0.1"
      )
      .to(
        ".mobile-backdrop",
        { opacity: 0, duration: 0.3, ease: "power2.in" },
        "-=0.3"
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
    { name: "Home", id: "hero", icon: "01" },
    { name: "About", id: "about", icon: "02" },
    { name: "Projects", id: "projects", icon: "03" },
  ];

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={cn(
          "navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm border-b"
            : "bg-background border-b border-border"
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
                <span className="text-xs text-muted-foreground">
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
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-primary" />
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
                className="relative"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="mobile-menu-container fixed inset-0 z-[70] md:hidden invisible"
        >
          {/* Backdrop overlay */}
          <div
            className="mobile-backdrop absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={handleCloseMenu}
          />

          {/* Slide-in panel with theme-aware background */}
          <div
            className="mobile-menu-panel absolute top-0 right-0 h-full w-[75%] max-w-sm 
                       bg-card border-l shadow-2xl flex flex-col overflow-y-auto"
            style={{ willChange: "transform" }}
          >
            {/* Content container */}
            <div className="relative flex flex-col h-full p-6">
              {/* Header */}
              <div className="mobile-menu-header flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="font-mono text-sm text-muted-foreground">
                    MENU
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close menu"
                  onClick={handleCloseMenu}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => scrollToSection(link.id)}
                      className={cn(
                        "mobile-link w-full text-left rounded-xl px-4 py-4",
                        "flex items-center justify-between group",
                        "transition-all duration-200",
                        isActive
                          ? "bg-primary/10 border border-primary/20"
                          : "hover:bg-accent border border-transparent"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            "text-xs font-mono",
                            isActive ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          {link.icon}
                        </span>
                        <span
                          className={cn(
                            "text-lg font-medium",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground"
                          )}
                        >
                          {link.name}
                        </span>
                      </div>
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isActive
                            ? "text-primary translate-x-1"
                            : "text-muted-foreground group-hover:translate-x-1"
                        )}
                      />
                    </button>
                  );
                })}

                {/* CTA Button */}
                <Button
                  variant="default"
                  className="mobile-link mt-6 w-full py-4"
                  onClick={() => scrollToSection("contact")}
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  GET IN TOUCH
                </Button>
              </nav>

              {/* Footer */}
              <div className="mobile-menu-footer mt-auto pt-6 border-t">
                <p className="text-xs text-muted-foreground text-center font-mono">
                  ESC to close • © 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
