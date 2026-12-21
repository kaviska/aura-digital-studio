/**
 * Every editable piece of static site text, with English and Japanese defaults.
 *
 * Admins can override any value from the admin panel ("Site Text" tab); overrides
 * live in MongoDB (`siteContent` collection) and fall back to these defaults.
 * A Japanese value left empty falls back to English.
 */

export type Lang = "en" | "ja";

export type ContentField = {
  key: string;
  label: string;
  en: string;
  ja: string;
  multiline?: boolean;
};

export type ContentGroup = {
  id: string;
  title: string;
  fields: ContentField[];
};

const f = (key: string, label: string, en: string, ja: string, multiline = false): ContentField => ({
  key,
  label,
  en,
  ja,
  multiline,
});

/** Section heading = start + highlighted (gradient) part + optional end. */
const heading = (prefix: string, en: [string, string, string?], ja: [string, string, string?]) => [
  f(`${prefix}.titleStart`, "Heading (start)", en[0], ja[0]),
  f(`${prefix}.titleHighlight`, "Heading (highlighted part)", en[1], ja[1]),
  f(`${prefix}.titleEnd`, "Heading (end, optional)", en[2] ?? "", ja[2] ?? ""),
];

export const contentGroups: ContentGroup[] = [
  {
    id: "nav",
    title: "Navigation",
    fields: [
      f("nav.projects", "Menu: Projects", "Projects", "制作実績"),
      f("nav.about", "Menu: About", "About", "会社概要"),
      f("nav.services", "Menu: Services", "Services", "サービス"),
      f("nav.technologies", "Menu: Technologies", "Technologies", "技術"),
      f("nav.contact", "Menu: Contact", "Contact", "お問い合わせ"),
      f("nav.getStarted", "Header button", "Get Started", "無料相談"),
    ],
  },
  {
    id: "hero",
    title: "Hero (top of page)",
    fields: [
      f("hero.badge", "Badge", "Now taking new projects", "新規プロジェクト受付中"),
      f("hero.titleBefore", "Headline (before rotating word)", "We Build", "私たちがつくる"),
      f("hero.rotatingWords", "Rotating words (comma separated)", "Scalable, Secure, Stunning, Smart", "スケーラブルな, 安全な, 美しい, スマートな"),
      f("hero.titleAfter", "Headline (second line)", "Digital Solutions", "デジタルソリューション"),
      f(
        "hero.subtitle",
        "Description",
        "We design and engineer web platforms, POS systems, e-commerce stores and SaaS products that help businesses grow and run more efficiently.",
        "Webプラットフォーム、POSシステム、ECサイト、SaaSプロダクトを設計・開発し、ビジネスの成長と業務効率化を支援します。",
        true,
      ),
      f("hero.ctaPrimary", "Primary button", "View Our Work", "制作実績を見る"),
      f("hero.ctaSecondary", "Secondary button", "Let's Talk", "相談する"),
      f("hero.stat1.value", "Stat 1 value (number + symbol)", "2+", ""),
      f("hero.stat1.label", "Stat 1 label", "Years Experience", "年の実績"),
      f("hero.stat2.value", "Stat 2 value", "10+", ""),
      f("hero.stat2.label", "Stat 2 label", "Projects Delivered", "納品プロジェクト"),
      f("hero.stat3.value", "Stat 3 value", "5+", ""),
      f("hero.stat3.label", "Stat 3 label", "Happy Clients", "満足いただいたお客様"),
      f("hero.stat4.value", "Stat 4 value", "99%", ""),
      f("hero.stat4.label", "Stat 4 label", "Client Satisfaction", "顧客満足度"),
    ],
  },
  {
    id: "projects",
    title: "Projects section",
    fields: [
      f("projects.eyebrow", "Small label", "Our Portfolio", "ポートフォリオ"),
      ...heading("projects", ["Featured ", "Projects"], ["注目の", "プロジェクト"]),
      f(
        "projects.subtitle",
        "Description",
        "Real products running in production. Explore what we've shipped for our clients.",
        "実際に稼働中のプロダクトです。これまでにお客様へ提供した実績をご覧ください。",
        true,
      ),
      f("projects.category.all", "Filter: All", "All", "すべて"),
      f("projects.category.pos", "Category: POS Systems", "POS Systems", "POSシステム"),
      f("projects.category.ecommerce", "Category: E-commerce", "E-commerce", "ECサイト"),
      f("projects.category.webapps", "Category: Web Apps", "Web Apps", "Webアプリ"),
      f("projects.category.wordpress", "Category: WordPress", "WordPress", "WordPress"),
      f("projects.viewLive", "Card link", "View live project", "サイトを見る"),
      f("projects.empty", "Empty category message", "No projects in this category yet.", "このカテゴリーのプロジェクトはまだありません。"),
    ],
  },
  {
    id: "about",
    title: "About section",
    fields: [
      f("about.eyebrow", "Small label", "About Us", "私たちについて"),
      ...heading("about", ["Transforming Ideas Into ", "Digital Reality"], ["アイデアを", "デジタルの形", "に"]),
      f(
        "about.subtitle",
        "Description",
        "With over a decade of experience, we've helped startups and enterprises build exceptional digital products that users love.",
        "10年以上の経験を活かし、スタートアップから大企業まで、ユーザーに愛されるデジタルプロダクトづくりを支援してきました。",
        true,
      ),
      f("about.storyTitle", "Story heading", "Our Story", "私たちのストーリー"),
      f(
        "about.story1",
        "Story paragraph 1",
        "OOLLN began as a small team of passionate developers with a shared vision: to make world-class software development accessible to businesses of all sizes.",
        "OOLLNは、「世界水準のソフトウェア開発を、あらゆる規模の企業に届けたい」という想いを共有する、情熱ある開発者の小さなチームから始まりました。",
        true,
      ),
      f(
        "about.story2",
        "Story paragraph 2",
        "Today, we're a full-service IT company with a global team of 5+ experts, serving clients across 2+ countries. From startups to Fortune 5+ companies, we've delivered solutions that matter.",
        "現在では5名以上の専門家が在籍するフルサービスのIT企業として、2か国以上のお客様にサービスを提供しています。スタートアップから大手企業まで、価値あるソリューションをお届けしてきました。",
        true,
      ),
      f("about.stat1.value", "Stat 1 value", "2+", ""),
      f("about.stat1.label", "Stat 1 label", "Years in Business", "事業年数"),
      f("about.stat2.value", "Stat 2 value", "10+", ""),
      f("about.stat2.label", "Stat 2 label", "Projects Completed", "完了プロジェクト"),
      f("about.stat3.value", "Stat 3 value", "5+", ""),
      f("about.stat3.label", "Stat 3 label", "Team Members", "チームメンバー"),
      f("about.stat4.value", "Stat 4 value", "2+", ""),
      f("about.stat4.label", "Stat 4 label", "Countries Served", "対応国数"),
      f("about.feature1.title", "Card 1 title", "Our Mission", "ミッション"),
      f(
        "about.feature1.text",
        "Card 1 text",
        "To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.",
        "テクノロジーの力で、企業の成長・効率化・競争力強化を実現する革新的なソリューションを提供すること。",
        true,
      ),
      f("about.feature2.title", "Card 2 title", "Our Vision", "ビジョン"),
      f(
        "about.feature2.text",
        "Card 2 text",
        "To be the global leader in digital transformation, setting the standard for excellence in software development and IT services.",
        "デジタルトランスフォーメーションのリーダーとして、ソフトウェア開発とITサービスにおける卓越性の基準となること。",
        true,
      ),
      f("about.feature3.title", "Card 3 title", "Innovation First", "イノベーション第一"),
      f(
        "about.feature3.text",
        "Card 3 text",
        "We stay ahead of technology trends, constantly exploring new tools and methodologies to deliver cutting-edge solutions.",
        "常に最新の技術トレンドを追い、新しいツールや手法を取り入れて最先端のソリューションを提供します。",
        true,
      ),
      f("about.feature4.title", "Card 4 title", "Client-Centric", "お客様第一"),
      f(
        "about.feature4.text",
        "Card 4 text",
        "Your success is our priority. We work closely with clients to understand their unique needs and deliver tailored solutions.",
        "お客様の成功こそが私たちの最優先事項です。一社一社のニーズを深く理解し、最適なソリューションをご提案します。",
        true,
      ),
    ],
  },
  {
    id: "services",
    title: "Services section",
    fields: [
      f("services.eyebrow", "Small label", "Our Services", "サービス"),
      ...heading("services", ["Comprehensive IT ", "Solutions"], ["トータルな", "ITソリューション"]),
      f(
        "services.subtitle",
        "Description",
        "From concept to deployment, we offer end-to-end services to bring your digital vision to life.",
        "企画から公開まで、一貫したサービスでお客様のデジタルビジョンを形にします。",
        true,
      ),
      f("services.learnMore", "Card link", "Learn More", "詳しく見る"),
      f("services.cta", "Bottom button", "Discuss Your Project", "プロジェクトを相談する"),
      ...[
        {
          en: ["Web Development", "Custom web applications built with modern frameworks like React, Next.js, and Vue. Responsive, fast, and SEO-optimized.", "Progressive Web Apps", "E-commerce Platforms", "Content Management Systems"],
          ja: ["Web開発", "React、Next.js、Vueなどのモダンなフレームワークで構築するオーダーメイドのWebアプリケーション。レスポンシブで高速、SEOにも最適化しています。", "プログレッシブWebアプリ（PWA）", "ECプラットフォーム", "CMS（コンテンツ管理システム）"],
        },
        {
          en: ["Mobile App Development", "Native and cross-platform mobile applications for iOS and Android using React Native, Flutter, and Swift.", "iOS & Android Apps", "Cross-Platform Solutions", "App Store Optimization"],
          ja: ["モバイルアプリ開発", "React Native、Flutter、Swiftを用いた、iOS・Android向けのネイティブおよびクロスプラットフォームアプリ。", "iOS・Androidアプリ", "クロスプラットフォーム開発", "アプリストア最適化（ASO）"],
        },
        {
          en: ["UI/UX Design", "User-centered design that combines aesthetics with functionality. We create interfaces that users love.", "User Research", "Wireframing & Prototyping", "Design Systems"],
          ja: ["UI/UXデザイン", "美しさと使いやすさを両立した、ユーザー中心のデザイン。ユーザーに愛されるインターフェースをつくります。", "ユーザーリサーチ", "ワイヤーフレーム・プロトタイプ", "デザインシステム"],
        },
        {
          en: ["SaaS & Custom Software", "End-to-end SaaS product development from concept to launch. Scalable architecture for growing businesses.", "Product Strategy", "MVP Development", "Scalable Architecture"],
          ja: ["SaaS・カスタムソフトウェア", "構想からリリースまで、SaaSプロダクト開発をワンストップで。成長するビジネスに対応するスケーラブルな設計です。", "プロダクト戦略", "MVP開発", "スケーラブルな設計"],
        },
        {
          en: ["API & System Integration", "Seamless integration of third-party services and APIs. Connect your systems for automated workflows.", "RESTful & GraphQL APIs", "Third-party Integrations", "Legacy System Migration"],
          ja: ["API・システム連携", "外部サービスやAPIとのスムーズな連携。システム同士をつなぎ、業務フローを自動化します。", "REST・GraphQL API", "外部サービス連携", "レガシーシステム移行"],
        },
        {
          en: ["DevOps & Cloud Services", "Cloud infrastructure setup and management. CI/CD pipelines, containerization, and monitoring.", "AWS, GCP, Azure", "Docker & Kubernetes", "CI/CD Pipelines"],
          ja: ["DevOps・クラウド", "クラウドインフラの構築と運用。CI/CDパイプライン、コンテナ化、監視まで対応します。", "AWS・GCP・Azure", "Docker・Kubernetes", "CI/CDパイプライン"],
        },
      ].flatMap((s, i) => {
        const n = i + 1;
        return [
          f(`services.item${n}.title`, `Service ${n} title`, s.en[0], s.ja[0]),
          f(`services.item${n}.text`, `Service ${n} description`, s.en[1], s.ja[1], true),
          f(`services.item${n}.point1`, `Service ${n} point 1`, s.en[2], s.ja[2]),
          f(`services.item${n}.point2`, `Service ${n} point 2`, s.en[3], s.ja[3]),
          f(`services.item${n}.point3`, `Service ${n} point 3`, s.en[4], s.ja[4]),
        ];
      }),
    ],
  },
  {
    id: "technologies",
    title: "Technologies section",
    fields: [
      f("tech.eyebrow", "Small label", "Our Tech Stack", "技術スタック"),
      ...heading("tech", ["Technologies We ", "Master"], ["私たちが得意とする", "テクノロジー"]),
      f(
        "tech.subtitle",
        "Description",
        "We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions.",
        "最先端の技術を活用し、堅牢で拡張性が高く、将来にわたって使い続けられるソリューションを構築します。",
        true,
      ),
    ],
  },
  {
    id: "why",
    title: "Why Choose Us section",
    fields: [
      f("why.eyebrow", "Small label", "Why Choose Us", "選ばれる理由"),
      ...heading("why", ["Your Success Is ", "Our Priority"], ["お客様の成功が", "私たちの最優先"]),
      f(
        "why.subtitle",
        "Description",
        "We're not just developers – we're your technology partners committed to your long-term success.",
        "私たちは単なる開発会社ではありません。お客様の長期的な成功に寄り添うテクノロジーパートナーです。",
        true,
      ),
      ...[
        ["Fast Delivery", "We follow agile methodologies to ensure rapid development and timely delivery without compromising quality.", "スピーディーな納品", "アジャイル開発により、品質を落とすことなく迅速かつ確実に納品します。"],
        ["Scalable Architecture", "Our solutions are built to grow with your business, handling increased loads seamlessly.", "拡張性の高い設計", "ビジネスの成長に合わせて拡張でき、アクセスの増加にもスムーズに対応します。"],
        ["Clean Code", "We write maintainable, well-documented code following industry best practices and standards.", "クリーンなコード", "業界のベストプラクティスに沿った、保守しやすくドキュメントの整ったコードを書きます。"],
        ["24/7 Support", "Our dedicated support team is always available to assist you with any issues or questions.", "24時間365日サポート", "専任のサポートチームが、いつでもご質問やトラブルに対応します。"],
        ["Innovation Driven", "We stay ahead of technology trends to bring you the most innovative solutions.", "革新的なアプローチ", "最新の技術トレンドを取り入れ、革新的なソリューションをお届けします。"],
        ["Proven Track Record", "10+ successful projects and 5+ satisfied clients speak to our commitment to excellence.", "確かな実績", "10件以上のプロジェクト実績と、5社以上のお客様からの満足の声が私たちの品質を証明しています。"],
      ].flatMap(([enTitle, enText, jaTitle, jaText], i) => [
        f(`why.item${i + 1}.title`, `Reason ${i + 1} title`, enTitle, jaTitle),
        f(`why.item${i + 1}.text`, `Reason ${i + 1} text`, enText, jaText, true),
      ]),
    ],
  },
  {
    id: "contact",
    title: "Contact section",
    fields: [
      f("contact.eyebrow", "Small label", "Get In Touch", "お問い合わせ"),
      ...heading("contact", ["Let's Build Something ", "Amazing"], ["一緒に", "最高のもの", "をつくりましょう"]),
      f(
        "contact.subtitle",
        "Description",
        "Have a project in mind? We'd love to hear about it. Get in touch and let's start the conversation.",
        "プロジェクトのご構想はありますか？ぜひお聞かせください。お気軽にお問い合わせください。",
        true,
      ),
      f("contact.formTitle", "Form heading", "Send us a message", "メッセージを送る"),
      f("contact.name", "Name label", "Name", "お名前"),
      f("contact.namePlaceholder", "Name placeholder", "John Doe", "山田 太郎"),
      f("contact.email", "Email label", "Email", "メールアドレス"),
      f("contact.emailPlaceholder", "Email placeholder", "john@example.com", "taro@example.com"),
      f("contact.subject", "Subject label", "Subject", "件名"),
      f("contact.subjectPlaceholder", "Subject placeholder", "Project Inquiry", "プロジェクトのご相談"),
      f("contact.message", "Message label", "Message", "メッセージ"),
      f("contact.messagePlaceholder", "Message placeholder", "Tell us about your project...", "プロジェクトの内容をお聞かせください..."),
      f("contact.send", "Send button", "Send Message", "送信する"),
      f("contact.sending", "Send button (sending)", "Sending...", "送信中..."),
      f("contact.successTitle", "Success popup title", "Message sent!", "送信しました！"),
      f("contact.successText", "Success popup text", "Thanks for reaching out. We'll get back to you within 24 hours.", "お問い合わせありがとうございます。24時間以内にご返信いたします。", true),
      f("contact.errorTitle", "Error popup title", "Message not sent", "送信できませんでした"),
      f("contact.errorText", "Error popup text", "Please try again, or contact us by email or WhatsApp.", "時間をおいて再度お試しいただくか、メールまたはWhatsAppでご連絡ください。", true),
      f("contact.infoTitle", "Info heading", "Contact Information", "連絡先"),
      f(
        "contact.infoText",
        "Info text",
        "Ready to start your project? Reach out through any of these channels and we'll respond within 24 hours.",
        "プロジェクトを始める準備はできましたか？以下のいずれかの方法でご連絡いただければ、24時間以内にご返信いたします。",
        true,
      ),
      f("contact.labelEmail", "Card label: Email", "Email", "メール"),
      f("contact.labelPhone", "Card label: Phone", "Phone", "電話"),
      f("contact.labelWhatsApp", "Card label: WhatsApp", "WhatsApp", "WhatsApp"),
      f("contact.whatsappValue", "WhatsApp card text (before number)", "Chat on", "チャットで相談："),
      f("contact.labelLocation", "Card label: Location", "Location", "所在地"),
      f("contact.address", "Address", "383-24 Oyaguchi, Matsudo, Chiba 270-0005, Japan", "〒270-0005 千葉県松戸市大谷口383-24"),
    ],
  },
  {
    id: "footer",
    title: "Footer",
    fields: [
      f(
        "footer.tagline",
        "Description",
        "Transforming ideas into digital reality. We build scalable, innovative solutions that drive business growth.",
        "アイデアをデジタルの形に。ビジネスの成長を支える、拡張性の高い革新的なソリューションをつくります。",
        true,
      ),
      f("footer.rights", "Copyright text", "All rights reserved.", "All rights reserved."),
      f("footer.servicesTitle", "Column heading: Services", "Services", "サービス"),
      f("footer.companyTitle", "Column heading: Company", "Company", "会社情報"),
      f("footer.legalTitle", "Column heading: Legal", "Legal", "規約・ポリシー"),
      f("footer.link.web", "Link: Web Development", "Web Development", "Web開発"),
      f("footer.link.mobile", "Link: Mobile Apps", "Mobile Apps", "モバイルアプリ"),
      f("footer.link.design", "Link: UI/UX Design", "UI/UX Design", "UI/UXデザイン"),
      f("footer.link.software", "Link: Custom Software", "Custom Software", "カスタムソフトウェア"),
      f("footer.link.cloud", "Link: Cloud Services", "Cloud Services", "クラウドサービス"),
      f("footer.link.projects", "Link: Our Projects", "Our Projects", "制作実績"),
      f("footer.link.about", "Link: About Us", "About Us", "会社概要"),
      f("footer.link.technologies", "Link: Technologies", "Technologies", "技術"),
      f("footer.link.contact", "Link: Contact", "Contact", "お問い合わせ"),
      f("footer.link.privacy", "Link: Privacy Policy", "Privacy Policy", "プライバシーポリシー"),
      f("footer.link.terms", "Link: Terms of Service", "Terms of Service", "利用規約"),
      f("footer.link.cookies", "Link: Cookie Policy", "Cookie Policy", "Cookieポリシー"),
    ],
  },
  {
    id: "whatsapp",
    title: "WhatsApp popup",
    fields: [
      f("whatsapp.greeting", "Greeting", "Hi there 👋", "こんにちは 👋"),
      f("whatsapp.text", "Message", "Have a project in mind? Chat with us on WhatsApp.", "プロジェクトのご相談はWhatsAppでお気軽にどうぞ。", true),
      f("whatsapp.button", "Button", "Start chat", "チャットを始める"),
    ],
  },
];

export const contentFields: ContentField[] = contentGroups.flatMap((group) => group.fields);

export const contentDefaults: Record<string, ContentField> = Object.fromEntries(
  contentFields.map((field) => [field.key, field]),
);

export type ContentOverrides = Record<string, { en?: string; ja?: string }>;
