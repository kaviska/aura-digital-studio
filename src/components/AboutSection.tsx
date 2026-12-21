import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Eye, Lightbulb, Users } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { HeadingText } from "@/i18n/HeadingText";

const featureIcons = [Target, Eye, Lightbulb, Users];
const statNumbers = [1, 2, 3, 4];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="about" className="section-container" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">{t("about.eyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <HeadingText prefix="about" />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("about.subtitle")}</p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-8 md:p-12 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl font-bold mb-4">{t("about.storyTitle")}</h3>
              <p className="text-muted-foreground mb-4">{t("about.story1")}</p>
              <p className="text-muted-foreground">{t("about.story2")}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {statNumbers.map((n, index) => (
                <motion.div
                  key={n}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  className="glass rounded-xl p-6 text-center hover-lift"
                >
                  <div className="font-display text-3xl font-bold gradient-text mb-1">
                    {t(`about.stat${n}.value`)}
                  </div>
                  <div className="text-sm text-muted-foreground">{t(`about.stat${n}.label`)}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureIcons.map((Icon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="spotlight relative glass rounded-xl p-6 hover-lift group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-cyan/30 group-hover:to-accent/30 transition-colors">
                <Icon className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{t(`about.feature${index + 1}.title`)}</h3>
              <p className="text-sm text-muted-foreground">{t(`about.feature${index + 1}.text`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
