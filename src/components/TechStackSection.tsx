import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TechSlider } from "@/components/TechSlider";
import { useLanguage } from "@/i18n/LanguageProvider";
import { HeadingText } from "@/i18n/HeadingText";

export function TechStackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="technologies" className="section-container bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="section-eyebrow">{t("tech.eyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <HeadingText prefix="tech" />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("tech.subtitle")}</p>
        </motion.div>

        <TechSlider />
      </div>
    </section>
  );
}
