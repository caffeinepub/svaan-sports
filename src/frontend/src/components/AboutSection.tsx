import { Globe2, PackageCheck, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef } from "react";

const AboutSection = forwardRef<HTMLElement>((_, ref) => {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Quality Assured",
      description:
        "Every product undergoes rigorous quality inspection before export, meeting international standards and certifications.",
    },
    {
      icon: Globe2,
      title: "Global Reach",
      description:
        "Active trading partnerships across North America, Europe, Asia-Pacific, and the Middle East — 40+ countries served.",
    },
    {
      icon: PackageCheck,
      title: "Bulk Orders",
      description:
        "Specialized in high-volume procurement for sports federations, retailers, and distributors with competitive pricing.",
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            oklch(0.22 0.06 255) 0px,
            oklch(0.22 0.06 255) 1px,
            transparent 1px,
            transparent 24px
          )`,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-gold-500 text-sm font-heading font-semibold tracking-[0.2em] uppercase mb-4">
            Who We Are
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-5">
            Your Global Sports Trade Partner
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Founded on a passion for sport and global commerce, Svaan bridges
            manufacturers and markets worldwide. We source premium equipment
            directly from production hubs and deliver to distributors,
            federations, and retailers across the globe.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="relative">
              <div className="bg-navy-900 rounded-2xl p-8 shadow-navy">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Export Countries", value: "40+" },
                    { label: "Active Products", value: "500+" },
                    { label: "Verified Suppliers", value: "120+" },
                    { label: "Annual Volume", value: "$50M+" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-navy-800 rounded-xl p-5 flex flex-col gap-1"
                    >
                      <span className="font-display text-2xl font-bold text-gold-500">
                        {item.value}
                      </span>
                      <span className="text-white/60 text-xs uppercase tracking-wider">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Gold accent line */}
              <div className="absolute -bottom-2 left-8 right-8 h-1 gold-gradient rounded-full opacity-60" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <h3 className="font-display text-2xl font-bold text-foreground">
              From Sourcing to Delivery — We Handle It All
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              With over 12 years in the sports equipment trade industry, Svaan
              has built an unparalleled network of manufacturers, logistics
              partners, and customs specialists. Whether you need a single
              container or a recurring supply chain, we deliver precision at
              every step.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team of trade specialists manages everything from product
              sourcing and quality control to documentation, freight forwarding,
              and last-mile delivery — so you can focus on your business.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              {[
                "ISO Certified",
                "Licensed Broker",
                "Customs Bonded",
                "FIEO Member",
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full border border-border"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl p-7 card-hover shadow-xs"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-5">
                <item.icon size={22} className="text-gold-500" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = "AboutSection";
export default AboutSection;
