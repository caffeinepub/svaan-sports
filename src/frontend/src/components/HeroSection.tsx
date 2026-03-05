import { Button } from "@/components/ui/button";
import { ArrowDown, Globe } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onQuote: () => void;
}

export default function HeroSection({ onQuote }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1400x600.jpg"
          alt="Svaan Sports Hero"
          className="w-full h-full object-cover object-center"
        />
        {/* Deep overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />
      </div>

      {/* Decorative gold geometric lines */}
      <div className="absolute top-1/3 right-0 w-80 h-px bg-gradient-to-l from-transparent via-gold-500/40 to-transparent" />
      <div className="absolute top-1/2 right-8 w-48 h-px bg-gradient-to-l from-transparent via-gold-500/25 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <Globe size={16} className="text-gold-500" />
            <span className="text-gold-500 text-sm font-heading font-semibold tracking-[0.2em] uppercase">
              Global Sports Equipment Trade
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Global Sports <span className="text-gold-500">Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl md:text-3xl font-heading text-white/80 mb-4 font-light tracking-wide"
          >
            Import. Export. Perform.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-base md:text-lg text-white/60 mb-10 max-w-xl leading-relaxed"
          >
            Svaan connects global manufacturers and distributors with premium
            sports equipment — from professional arenas to local clubs. Trusted
            sourcing across 40+ countries.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              onClick={onQuote}
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold tracking-wide text-base px-8 shadow-gold"
            >
              Get a Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onQuote}
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/60 font-medium tracking-wide text-base px-8"
            >
              Explore Products
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex flex-wrap gap-8"
          >
            {[
              { value: "40+", label: "Countries" },
              { value: "500+", label: "Products" },
              { value: "12yrs", label: "Experience" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-2xl font-bold text-gold-500">
                  {stat.value}
                </span>
                <span className="text-white/50 text-xs uppercase tracking-widest mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
