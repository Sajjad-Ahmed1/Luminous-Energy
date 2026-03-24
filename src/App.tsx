/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  Leaf, 
  Globe, 
  Award, 
  Zap, 
  Linkedin, 
  Twitter, 
  Github,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center items-center px-6 ${
          isScrolled ? "py-4" : "py-8"
        }`}
      >
        <div 
          className={`w-full max-w-7xl flex justify-between items-center transition-all duration-500 rounded-button px-6 py-3 ${
            isScrolled ? "glass-nav bg-black/40 scale-95" : "bg-transparent"
          }`}
        >
          <a href="/" className="text-2xl font-extrabold text-primary tracking-tighter font-headline" aria-label="Luminous Home">
            Luminous
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 font-headline font-bold text-sm tracking-wide">
            {["Home", "About", "Highlights", "Shoutouts", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-on-surface-variant hover:text-primary transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              className="hidden md:flex bg-primary text-white px-6 py-2.5 rounded-button font-bold text-sm hover:bg-primary-container active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20"
              aria-label="Start your journey with Luminous"
            >
              Let's Start Now
            </button>
            <button 
              className="md:hidden p-2 text-on-surface hover:bg-white/10 rounded-button transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-6 right-6 mt-4 glass-nav bg-black/80 rounded-card p-8 shadow-2xl border border-white/10"
          >
            <div className="flex flex-col gap-6 font-headline font-bold text-lg">
              {["Home", "About", "Highlights", "Shoutouts", "Contact"].map((item) => (
                <a key={item} href="#" className="text-on-surface-variant hover:text-primary transition-colors flex justify-between items-center">
                  {item}
                  <ChevronRight size={20} className="text-primary" />
                </a>
              ))}
              <button className="bg-primary text-white px-6 py-4 rounded-button font-bold text-center mt-4 shadow-xl shadow-primary/30">
                Let's Start Now
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <header className="relative w-full min-h-screen flex flex-col justify-center pt-20 px-6 md:px-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop" 
              alt="Industrial wind turbines at dusk" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 hero-overlay backdrop-blur-[2px]" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
          >
            <div className="lg:col-span-8">
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Next-Gen Energy Solutions
              </motion.div>
              
              <motion.h1 
                variants={itemVariants}
                className="font-headline font-extrabold text-5xl md:text-7xl lg:text-8xl text-on-surface leading-[1.05] tracking-tighter mb-8"
              >
                Where Clean Energy <br />
                <span className="text-gradient">Shapes Tomorrow.</span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-xl md:text-2xl text-on-surface-variant max-w-2xl font-medium leading-relaxed mb-12"
              >
                Empowering the future through engineered sustainable solutions that define the Luminous Horizon. High-performance infrastructure for a resilient world.
              </motion.p>

              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap items-center gap-6"
              >
                <button className="bg-primary text-white px-8 py-4 rounded-button font-bold text-lg flex items-center gap-3 shadow-2xl shadow-primary/40 hover:bg-primary-container hover:-translate-y-1 transition-all duration-300">
                  How It Works
                  <ArrowRight size={20} />
                </button>
                <button className="bg-white/5 backdrop-blur-md px-8 py-4 rounded-button font-bold text-lg text-on-surface border border-white/10 hover:bg-white/10 transition-all duration-300">
                  Our Vision
                </button>
              </motion.div>
            </div>

            <motion.div 
              variants={itemVariants}
              className="lg:col-span-4 flex justify-center lg:justify-end"
            >
              <div className="bg-surface-container-high/60 backdrop-blur-3xl p-8 rounded-card shadow-2xl border border-white/5 max-w-sm w-full group overflow-hidden">
                <div className="rounded-xl overflow-hidden mb-6 aspect-video relative">
                  <img 
                    src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop" 
                    alt="Solar panels reflecting the sky" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <h3 className="font-headline font-bold text-primary text-xl mb-3">Where Sustainability Meets Style.</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Clean energy solutions that balance performance, design, and responsibility. Engineered for the long term.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </header>

        {/* Impact Section */}
        <section id="highlights" className="py-32 px-6 md:px-20 bg-surface relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24"
            >
              <div className="max-w-2xl">
                <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Our Global Impact</span>
                <h2 className="font-headline font-extrabold text-4xl md:text-6xl text-on-surface tracking-tight">Pioneering Progress.</h2>
              </div>
              <p className="text-on-surface-variant text-lg max-w-md font-medium leading-relaxed border-l-2 border-primary/20 pl-8">
                From remote villages to industrial hubs, our kinetic energy nodes are powering the next era of human achievement.
              </p>
            </motion.div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Main Highlight */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="md:col-span-8 bg-surface-container-low rounded-card overflow-hidden group relative h-[600px] border border-white/5"
              >
                <img 
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop" 
                  alt="Solar Initiative in the North" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent flex flex-col justify-end p-10 md:p-16">
                  <div className="inline-flex items-center gap-2 text-secondary font-bold mb-4">
                    <span className="w-8 h-0.5 bg-secondary" />
                    Success Story
                  </div>
                  <h3 className="text-on-surface text-3xl md:text-5xl font-headline font-bold mb-6 tracking-tight">Grid Integration: The Nordic Initiative</h3>
                  <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">Reducing carbon emissions by 40% across three major industrial zones through our Luminous hybrid system.</p>
                </div>
              </motion.div>

              {/* Stats Card */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:col-span-4 bg-primary-container/20 rounded-card p-12 flex flex-col justify-center items-center text-center border border-primary/10 relative group"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 relative">
                  <Zap className="text-primary" size={48} />
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-20" />
                </div>
                <h4 className="font-headline font-bold text-6xl md:text-7xl mb-4 tracking-tighter text-on-surface">1.2 GW</h4>
                <p className="text-on-surface-variant font-bold uppercase tracking-widest text-xs">Clean energy generated annually</p>
              </motion.div>

              {/* Feature Cards */}
              {[
                { icon: Leaf, title: "100% Sustainable", desc: "Every component in our turbines is recyclable or biodegradable by 2030.", color: "text-primary" },
                { icon: Globe, title: "Global Reach", desc: "Active operations in 14 countries, bringing light to over 2 million homes.", color: "text-secondary" },
                { icon: Award, title: "Award Winning", desc: "Voted 'Sustainable Design of the Year' by the Global Energy Forum.", color: "text-on-surface-variant" }
              ].map((feature, idx) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * idx }}
                  className="md:col-span-4 bg-surface-container-high rounded-card p-10 flex flex-col justify-between hover:bg-surface-container-low transition-all duration-500 border border-white/5 group"
                >
                  <feature.icon className={`${feature.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`} size={48} />
                  <div>
                    <h4 className="font-headline font-bold text-2xl text-on-surface mt-8 mb-4">{feature.title}</h4>
                    <p className="text-on-surface-variant leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low pt-32 pb-12 px-6 md:px-20 rounded-t-container border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-4">
              <div className="text-3xl font-extrabold text-primary tracking-tighter font-headline mb-8">
                Luminous
              </div>
              <p className="text-on-surface-variant max-w-xs leading-relaxed font-medium text-lg">
                Empowering humanity with the tools of tomorrow. Sustainability isn't just a goal; it's our design philosophy.
              </p>
            </div>
            
            <div className="md:col-span-2">
              <h5 className="text-primary font-bold uppercase tracking-widest text-xs mb-8">Navigate</h5>
              <ul className="flex flex-col gap-5 text-on-surface-variant font-bold text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Projects</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h5 className="text-primary font-bold uppercase tracking-widest text-xs mb-8">Sustainability</h5>
              <ul className="flex flex-col gap-5 text-on-surface-variant font-bold text-sm">
                <li><a href="#" className="text-secondary hover:opacity-80 transition-opacity">2024 ESG Report</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Carbon Offset</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h5 className="text-primary font-bold uppercase tracking-widest text-xs mb-8">Connect</h5>
              <div className="flex gap-6">
                {[Linkedin, Twitter, Github].map((Icon, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="w-14 h-14 rounded-button bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all duration-300 border border-white/5 shadow-xl"
                    aria-label={`Follow us on ${Icon.name}`}
                  >
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-on-surface-variant text-sm font-bold tracking-wide">
            <p>© 2024 Luminous Energy. Shaping Tomorrow. Engineered for Resilience.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
