import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";

const SLIDES = [hero1, hero3, hero2, hero4];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden text-white">
      {/* Background slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={i}
            src={SLIDES[i]}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.18 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4, ease: "easeInOut" }, scale: { duration: 8, ease: "linear" } }}
            className="absolute inset-0 h-full w-full object-cover"
            width={1920}
            height={1080}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        </AnimatePresence>
        {/* Dark navy gradient overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,27,58,0.55)_0%,rgba(6,27,58,0.85)_55%,rgba(6,27,58,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(11,45,99,0.6),transparent_60%)]" />
      </div>

      {/* Floating gradient orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-[28rem] w-[28rem] rounded-full bg-brand-blue/40 blur-3xl animate-float-orb" />
        <div className="absolute bottom-0 -right-32 h-[32rem] w-[32rem] rounded-full bg-brand-green/30 blur-3xl animate-float-orb" style={{ animationDelay: "-6s" }} />
      </div>

      {/* Subtle grid */}
      <div aria-hidden className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px]" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 lg:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
          Enterprise Technology & Talent Solutions
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-5xl text-balance text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          Empowering Businesses Through{" "}
          <span className="bg-gradient-to-r from-white via-white to-[oklch(0.85_0.18_134)] bg-clip-text text-transparent">
            Technology,
          </span>{" "}
          <span className="bg-gradient-to-r from-[oklch(0.85_0.18_134)] to-[oklch(0.7_0.15_137)] bg-clip-text text-transparent">
            Data
          </span>{" "}
          &{" "}
          <span className="bg-gradient-to-r from-[oklch(0.75_0.13_220)] to-white bg-clip-text text-transparent">
            Talent Solutions
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed"
        >
          Pinaka Solutions delivers enterprise-grade software development, AI,
          data engineering, cloud transformation, IT consulting and global
          talent solutions that help organizations scale faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/contact"
            className="group inline-flex h-12 items-center gap-2 rounded-full gradient-brand px-7 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all"
          >
            Get Started
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to="/services"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10 transition-colors"
          >
            Our Services
          </Link>
        </motion.div>

        {/* Slide indicator */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={[
                "h-1.5 rounded-full transition-all",
                idx === i ? "w-10 bg-brand-accent" : "w-4 bg-white/30 hover:bg-white/50",
              ].join(" ")}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          aria-hidden
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 text-xs"
        >
          <span className="tracking-widest uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </div>
    </section>
  );
}