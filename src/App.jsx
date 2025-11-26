import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ThemeProvider } from "./components/ui/theme-provider";
import TechStackMarquee from "./components/MernLogoLoop";
import LoadingScreen from "./components/LoadingScreen";
import About from "./components/About";
import { Toaster } from "./components/ui/sonner";

function App() {
  // Loading screen shows for 1 second - just long enough to create anticipation
  const [showLoading, setShowLoading] = useState(true);

  return (
    <ThemeProvider>
      {showLoading ? (
        <LoadingScreen
          duration={1000}
          autoHide={false}
          onDone={() => setShowLoading(false)}
        />
      ) : (
        <div className="min-h-screen bg-background text-foreground">
          <Navbar />
          <main>
            <Hero />
            <TechStackMarquee speed={40} />
            <About />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}

export default App;
