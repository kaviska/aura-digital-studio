import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Shield, Code, Headphones, Rocket, Award } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { HeadingText } from "@/i18n/HeadingText";

// Text for each reason comes from site content keys why.item{n}.*
const reasonIcons = [Zap, Shield, Code, Headphones, Rocket, Award];

export function WhyChooseUsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section className="section-container" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">{t("why.eyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <HeadingText prefix="why" />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("why.subtitle")}</p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasonIcons.map((Icon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Gradient Border Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan to-accent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />

              <div className="spotlight relative glass rounded-2xl p-8 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan/20 to-accent/20 flex items-center justify-center mb-6 group-hover:from-cyan/30 group-hover:to-accent/30 transition-colors">
                  <Icon className="w-7 h-7 text-cyan" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-cyan transition-colors">
                  {t(`why.item${index + 1}.title`)}
                </h3>
                <p className="text-muted-foreground">{t(`why.item${index + 1}.text`)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
