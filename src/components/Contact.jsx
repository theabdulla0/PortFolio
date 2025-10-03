import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".contact-content",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <section
      id="contact"
      className="contact-section min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="contact-content text-4xl md:text-5xl font-bold mb-6">
          Get In Touch
        </h2>
        <p className="contact-content text-lg text-muted-foreground mb-8">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your visions. Feel free to reach out if
          you'd like to connect!
        </p>
        <div className="contact-content mb-8">
          <Button size="lg" asChild>
            <a href="mailto:john.doe@example.com">
              <Mail className="mr-2 h-5 w-5" />
              john.doe@example.com
            </a>
          </Button>
        </div>
        <div className="contact-content flex justify-center gap-4">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Button key={link.label} variant="outline" size="icon" asChild>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
