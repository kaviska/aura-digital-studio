import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Smartphone, Palette, Cloud, Plug, Cog, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { HeadingText } from "@/i18n/HeadingText";

// Text for each service comes from site content keys services.item{n}.*
const services = [
  { icon: Globe, slug: "web-development" },
  { icon: Smartphone, slug: "mobile-app-development" },
  { icon: Palette, slug: "ui-ux-design" },
  { icon: Cloud, slug: "saas-custom-software" },
  { icon: Plug, slug: "api-system-integration" },
  { icon: Cog, slug: "devops-cloud-services" },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="services" className="section-container bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">{t("services.eyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <HeadingText prefix="services" />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("services.subtitle")}</p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const key = `services.item${index + 1}`;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="spotlight group relative glass rounded-2xl p-8 hover-lift cursor-pointer"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan to-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 shadow-lg shadow-primary/20">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Title & Description */}
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-cyan transition-colors">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">{t(`${key}.text`)}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                      <span className="text-muted-foreground">{t(`${key}.point${n}`)}</span>
                    </li>
                  ))}
                </ul>

                {/* Stretched link makes the whole card clickable */}
                <a
                  href={`/services/${service.slug}`}
                  className="flex items-center gap-2 text-cyan font-medium text-sm group-hover:gap-3 transition-all before:absolute before:inset-0 before:rounded-2xl before:content-['']"
                >
                  {t("services.learnMore")}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">
              {t("services.cta")}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
