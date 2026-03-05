import { BadgeCheck, Boxes, Search, Ship } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef } from "react";

const services = [
  {
    icon: Search,
    title: "Global Sourcing",
    description:
      "We identify and vet the world's finest sports equipment manufacturers — from football boots to professional gym equipment — ensuring you get the best quality at competitive prices.",
    features: ["Factory audits", "Sample verification", "Price negotiation"],
  },
  {
    icon: Ship,
    title: "Export Solutions",
    description:
      "Complete end-to-end export management including freight forwarding, customs documentation, HS code classification, and insurance for all major global corridors.",
    features: [
      "Door-to-door delivery",
      "Customs clearance",
      "Trade documentation",
    ],
  },
  {
    icon: Boxes,
    title: "Bulk & Wholesale",
    description:
      "Purpose-built for large-volume buyers — sports retailers, national federations, event organizers — with tiered pricing, flexible MOQs, and dedicated account management.",
    features: ["MOQ flexibility", "Volume discounts", "Dedicated accounts"],
  },
  {
    icon: BadgeCheck,
    title: "Quality Inspection",
    description:
      "Independent pre-shipment inspections at the factory, ensuring every batch meets your spec sheets, safety certifications, and quality benchmarks before loading.",
    features: ["Pre-shipment checks", "Lab testing", "Certification review"],
  },
];

const ServicesSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section
      ref={ref}
      id="services"
      className="py-24 svaan-gradient relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/3 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold-500 text-sm font-heading font-semibold tracking-[0.2em] uppercase mb-4">
            What We Do
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            End-to-End Trade Services
          </h2>
          <p className="text-white/60 text-base leading-relaxed">
            From factory floor to your warehouse door, we handle every stage of
            the international sports equipment supply chain.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group relative bg-white/5 hover:bg-white/8 border border-white/10 hover:border-gold-500/30 rounded-2xl p-7 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-6">
                <service.icon size={20} className="text-gold-500" />
              </div>

              <h3 className="font-heading text-lg font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Features */}
              <ul className="flex flex-col gap-2">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-xs text-white/50"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-500/0 to-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

ServicesSection.displayName = "ServicesSection";
export default ServicesSection;
