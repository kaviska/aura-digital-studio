"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

const footerLinks = {
  services: [
    { key: "footer.link.web", href: "/services/web-development" },
    { key: "footer.link.mobile", href: "/services/mobile-app-development" },
    { key: "footer.link.design", href: "/services/ui-ux-design" },
    { key: "footer.link.software", href: "/services/saas-custom-software" },
    { key: "footer.link.cloud", href: "/services/devops-cloud-services" },
  ],
  company: [
    { key: "footer.link.projects", href: "/#projects" },
    { key: "footer.link.about", href: "/#about" },
    { key: "footer.link.technologies", href: "/#technologies" },
    { key: "footer.link.contact", href: "/#contact" },
  ],
  legal: [
    { key: "footer.link.privacy", href: "/legal/privacy-policy" },
    { key: "footer.link.terms", href: "/legal/terms-of-service" },
    { key: "footer.link.cookies", href: "/legal/cookie-policy" },
  ],
};

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
             <img src="/logo%20(1).png" alt="OOLLN logo" width={40} height={40} />
              <span className="font-display font-bold text-xl">OOLLN</span>
            </a>
            <p className="text-muted-foreground text-sm mb-6">
              {t("footer.tagline")}
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} OOLLN. {t("footer.rights")}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4">{t("footer.servicesTitle")}</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold mb-4">{t("footer.companyTitle")}</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold mb-4">{t("footer.legalTitle")}</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Back to Top: sits above the WhatsApp button, appears after scrolling */}
      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            className="fixed bottom-[5.5rem] right-[1.5625rem] z-40 md:bottom-28 md:right-[2.5625rem]"
          >
            <Button
              variant="hero"
              size="icon"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="rounded-full shadow-lg"
            >
              <ArrowUp className="w-5 h-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
