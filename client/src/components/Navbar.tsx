import { Link } from "wouter";
import { Wifi, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8",
        scrolled ? "py-4 bg-white/80 backdrop-blur-md shadow-sm" : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
            <Wifi className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-slate-900">
            Instant<span className="text-primary">Net</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("home")} className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Home</button>
          <button onClick={() => scrollToSection("packages")} className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Packages</button>
          <button onClick={() => scrollToSection("features")} className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Why Us</button>
        </div>

        <button
          onClick={() => scrollToSection("contact")}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300",
            scrolled
              ? "bg-primary text-white hover:bg-primary/90 shadow-md hover:shadow-lg"
              : "bg-white text-primary hover:bg-white/90 shadow-lg"
          )}
        >
          <Phone className="w-4 h-4" />
          <span>Get Connected</span>
        </button>
      </div>
    </nav>
  );
}
