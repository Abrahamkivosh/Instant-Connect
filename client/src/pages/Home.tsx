import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Features } from "@/components/Features";
import { PackageCard } from "@/components/PackageCard";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Wifi, ArrowDown, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

const PACKAGES = [
  { speed: 3, price: 1000 },
  { speed: 5, price: 1500 },
  { speed: 10, price: 2000, isPopular: true },
  { speed: 15, price: 2500 },
  { speed: 20, price: 3000 },
  { speed: 30, price: 3500 },
  { speed: 40, price: 4000 },
  { speed: 50, price: 5000 },
];

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState("");

  const handlePlanSelect = (plan: string) => {
    setSelectedPlan(plan);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-slate-900 overflow-hidden">
          <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-accent/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
          
          {/* Unsplash hero image with overlay */}
          {/* network fiber optic cables technology */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://pixabay.com/get/g84bb05e6aea8cb07dc517b390e186d2529dd11a5f5a95b040670be6fc0a31be80d8ff270b0bc6c75a44fe7e0dc1768db7ca69781f5807cae3af7b8f92e2543b6_1280.jpg')] bg-cover bg-center mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-blue-200 mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Live in Machakos County</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 leading-[1.1]">
                Internet at the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Speed of Life
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Experience seamless streaming, gaming, and working with Machakos' most reliable fiber network. Affordable plans starting from KES 1000.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-900/50 transition-all hover:scale-105"
                >
                  View Packages
                </button>
                <button 
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-lg transition-all"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>

            {/* Hero Visual - Abstract Network representation */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Wifi className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold">Status: Connected</div>
                      <div className="text-green-400 text-sm">Excellent Signal</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Download Speed</div>
                    <div className="text-3xl font-bold text-white font-mono">50.0 <span className="text-base text-slate-400">Mbps</span></div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full opacity-60" />
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[45%] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full opacity-40" />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <div className="text-slate-400 text-sm mb-1">Latency</div>
                    <div className="text-white font-bold text-xl">4ms</div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <div className="text-slate-400 text-sm mb-1">Uptime</div>
                    <div className="text-white font-bold text-xl">99.9%</div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements behind the card */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary rounded-full blur-3xl opacity-40" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent rounded-full blur-3xl opacity-40" />
            </motion.div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 hidden lg:block">
            <ArrowDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION */}
      <section id="packages" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-600">
            Choose the perfect speed for your needs. No hidden fees, no contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.speed}
              speed={pkg.speed}
              price={pkg.price}
              isPopular={pkg.isPopular}
              onSelect={handlePlanSelect}
            />
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <Features />

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-slate-600 mb-10">
                Contact us today to schedule your installation. Our team is ready to get you connected within 24 hours.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">Call Us Directly</h3>
                    <p className="text-slate-500 mb-2">Mon-Sat from 8am to 6pm</p>
                    <a href="tel:0757866131" className="text-2xl font-bold text-primary hover:text-blue-700 transition-colors">
                      0757 866 131
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">Email Support</h3>
                    <p className="text-slate-500 mb-2">We typically reply within 2 hours</p>
                    <a href="mailto:instantnetisp@gmail.com" className="text-lg font-bold text-slate-700 hover:text-primary transition-colors">
                      instantnetisp@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm selectedPlan={selectedPlan} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
