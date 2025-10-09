import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { BinaryTextAuto } from "./ui/BinaryTextAuto";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

// Initialize EmailJS with your public key
emailjs.init("m2jfb_u3RDV3iI6qk"); // Replace with your actual public key

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        "service_bsu9hcz", // Replace with your EmailJS service ID
        "template_sq9sk64", // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "the.abdulla@hotmail.com", // Your email
        }
      );

      if (result.status === 200) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Failed to send email:", error);
      toast.error(
        "Failed to send message. Please try again or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  return (
    <section
      id="contact"
      className="contact-section relative min-h-screen flex items-center justify-center px-6 py-20 md:py-28"
    >
      {/* subtle background grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(90deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px),repeating-linear-gradient(0deg,hsl(var(--foreground)/.25)_0_1px,transparent_1px_40px)]" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* LEFT: Contact Info */}
          <div className="flex flex-col justify-center">
            <h2 className="contact-content text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 uppercase tracking-tight">
              Lets Work Together
            </h2>

            <div className="flex items-center gap-3 mb-6 contact-content">
              <div className="h-px bg-border flex-1" />
              <span className="text-xs md:text-sm font-mono uppercase tracking-wider text-foreground px-3">
                Get in touch
              </span>
              <div className="h-px bg-border flex-1" />
            </div>

            <p className="contact-content text-base md:text-lg text-foreground/85 leading-relaxed mb-8">
              Get in touch today if you're looking to launch a website, refine
              your existing site, or discuss a potential collaboration, and
              let's find solutions together.
            </p>

            {/* Direct Email Button */}
            <div className="contact-content mb-8">
              <Button
                size="lg"
                asChild
                className="w-full md:w-auto group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <a
                  href="mailto:the.abdulla@hotmail.com"
                  className="flex items-center justify-center"
                >
                  <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                  the.abdulla@hotmail.com
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="contact-content">
              <div className="text-sm font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="text-yellow-300">◆</span>
                Connect on Social
              </div>
              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Button
                      key={link.label}
                      variant="outline"
                      size="icon"
                      asChild
                      className="transition-all duration-300 hover:border-yellow-300/50 hover:bg-yellow-300/5 hover:-translate-y-1 hover:shadow-md hover:shadow-yellow-300/20"
                    >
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
          </div>

          {/* RIGHT: Contact Form */}
          <div className="contact-content">
            <div className="relative border border-border rounded-lg p-6 md:p-8 bg-card/50 backdrop-blur-sm">
              {/* Decorative corners */}
              <span
                aria-hidden
                className="absolute -top-px right-12 h-4 w-4 rotate-45 bg-background border-t border-l border-border"
              />
              <span
                aria-hidden
                className="absolute -bottom-px left-12 h-4 w-4 rotate-45 bg-background border-b border-r border-border"
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-sm font-mono uppercase tracking-wider"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="transition-all duration-300 focus:border-yellow-300/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-sm font-mono uppercase tracking-wider"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="transition-all duration-300 focus:border-yellow-300/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="subject"
                    className="text-sm font-mono uppercase tracking-wider"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="transition-all duration-300 focus:border-yellow-300/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-sm font-mono uppercase tracking-wider"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="resize-none transition-all duration-300 focus:border-yellow-300/50"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full group relative overflow-hidden rounded-md bg-yellow-300 text-black font-mono transition-all duration-300 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-300/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin mr-2">⟳</span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        <BinaryTextAuto text="Send Message" />
                      </>
                    )}
                  </span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
