import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";
import { useLanguage } from "@/i18n/LanguageProvider";
import { HeadingText } from "@/i18n/HeadingText";

// Labels and the address come from site content keys (contact.label*, contact.address).
const contactInfo = [
  {
    icon: Mail,
    labelKey: "contact.labelEmail",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Phone,
    labelKey: "contact.labelPhone",
    value: CONTACT_PHONE_DISPLAY,
    href: `tel:${CONTACT_PHONE_TEL}`,
  },
  {
    icon: MessageCircle,
    labelKey: "contact.labelWhatsApp",
    valuePrefixKey: "contact.whatsappValue",
    value: CONTACT_PHONE_DISPLAY,
    href: WHATSAPP_URL,
  },
  {
    icon: MapPin,
    labelKey: "contact.labelLocation",
    valueKey: "contact.address",
    value: "",
    href: "https://www.google.com/maps/search/?api=1&query=383-24+Oyaguchi,+Matsudo,+Chiba+270-0005,+Japan",
  },
];

// const socialLinks = [
//   { icon: Linkedin, href: "#", label: "LinkedIn" },
//   { icon: Github, href: "#", label: "GitHub" },
//   { icon: Twitter, href: "#", label: "Twitter" },
// ];

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, lang } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");

      toast({
        title: t("contact.successTitle"),
        description: t("contact.successText"),
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: t("contact.errorTitle"),
        // Server error messages are English; Japanese visitors get the translated message.
        description:
          lang === "en" && error instanceof Error ? error.message : t("contact.errorText"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-eyebrow">{t("contact.eyebrow")}</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <HeadingText prefix="contact" />
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("contact.subtitle")}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="font-display text-2xl font-bold mb-6">{t("contact.formTitle")}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field to catch spam bots; hidden from real visitors */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t("contact.name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={t("contact.namePlaceholder")}
                    required
                    className="bg-secondary/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t("contact.email")}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t("contact.emailPlaceholder")}
                    required
                    className="bg-secondary/50"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  {t("contact.subject")}
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder={t("contact.subjectPlaceholder")}
                  required
                  className="bg-secondary/50"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  {t("contact.message")}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t("contact.messagePlaceholder")}
                  rows={5}
                  required
                  className="bg-secondary/50 resize-none"
                />
              </div>
              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  t("contact.sending")
                ) : (
                  <>
                    {t("contact.send")}
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-2xl font-bold mb-6">{t("contact.infoTitle")}</h3>
              <p className="text-muted-foreground mb-8">{t("contact.infoText")}</p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.labelKey}
                    href={item.href}
                    {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 glass rounded-xl hover-lift group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan/20 to-accent/20 flex items-center justify-center group-hover:from-cyan/30 group-hover:to-accent/30 transition-colors">
                      <item.icon className="w-5 h-5 text-cyan" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t(item.labelKey)}</p>
                      <p className="font-medium group-hover:text-cyan transition-colors">
                        {item.valueKey
                          ? t(item.valueKey)
                          : item.valuePrefixKey
                            ? `${t(item.valuePrefixKey)}${lang === "ja" ? "" : " "}${item.value}`
                            : item.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8"
            >
              {/* <p className="text-sm text-muted-foreground mb-4">Follow us on social media</p> */}
              {/* <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 rounded-lg glass flex items-center justify-center hover:bg-cyan/20 transition-colors group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-cyan transition-colors" />
                  </a>
                ))}
              </div> */}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
