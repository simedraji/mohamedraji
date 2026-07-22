"use client";

import { useState } from "react";

type Lang = "en" | "ar";

const copy = {
  en: {
    nav: ["About", "Expertise", "Vision"],
    contact: "Let’s talk",
    eyebrow: "AI SYSTEMS · DIGITAL BUSINESS · AUTOMATION",
    hero: <>I build <em>intelligent</em><br />systems that turn<br />the web into <em>leverage.</em></>,
    intro: "Mohamed Raji — Master of IT, AI Automation specialist and Agentic Coding expert. I help ambitious people build sharper online businesses.",
    scroll: "Scroll to discover",
    stat1: "years turning ideas into digital businesses",
    stat2: "focus: AI automation & agentic coding",
    aboutTitle: "The web is still the opportunity of a lifetime.",
    aboutText: "For more than a decade, I have worked where entrepreneurship, technology and execution meet. From building print-on-demand businesses to designing AI-powered workflows, my work is about creating systems that compound.",
    servicesTitle: "What I help you build.",
    services: [
      ["01", "AI Automation", "Workflows that remove friction, save hours and keep your business moving."],
      ["02", "Agentic Coding", "Practical AI agents and tools built around real business outcomes."],
      ["03", "Web Opportunity", "Digital strategies that turn skills, products and attention into durable revenue."],
    ],
    vision: "My long-term mission? Help more people use the web to create real freedom — with better systems, stronger skills and intelligent execution.",
    footer: "Build what matters.",
  },
  ar: {
    nav: ["نبذة", "الخبرات", "الرؤية"],
    contact: "تواصل معي",
    eyebrow: "أنظمة الذكاء الاصطناعي · الأعمال الرقمية · الأتمتة",
    hero: <>أبني <em>أنظمة ذكية</em><br />تحوّل الويب إلى<br /><em>فرص حقيقية.</em></>,
    intro: "محمد راجي — ماستر في تكنولوجيا المعلومات، خبير في أتمتة الذكاء الاصطناعي والبرمجة المعتمدة على الوكلاء. أساعد الطموحين على بناء أعمال رقمية أقوى.",
    scroll: "اكتشف المزيد",
    stat1: "سنوات في تحويل الأفكار إلى أعمال رقمية",
    stat2: "التركيز: أتمتة الذكاء الاصطناعي والبرمجة الوكيلة",
    aboutTitle: "الويب ما زال فرصة العمر.",
    aboutText: "لأكثر من عقد، أعمل عند نقطة التقاء ريادة الأعمال والتكنولوجيا والتنفيذ. من بناء أعمال الطباعة حسب الطلب إلى تصميم مسارات عمل مدعومة بالذكاء الاصطناعي، أركز على ابتكار أنظمة تنمو قيمتها مع الوقت.",
    servicesTitle: "ما الذي أساعدك على بنائه؟",
    services: [
      ["01", "أتمتة الذكاء الاصطناعي", "مسارات عمل تقلل الاحتكاك، توفر الوقت، وتحافظ على سرعة أعمالك."],
      ["02", "البرمجة الوكيلة", "وكلاء وأدوات ذكاء اصطناعي عملية، مبنية على نتائج تجارية ملموسة."],
      ["03", "فرص الويب", "استراتيجيات رقمية تحوّل المهارات والمنتجات والاهتمام إلى دخل مستدام."],
    ],
    vision: "رسالتي على المدى الطويل؟ مساعدة مزيد من الناس على استخدام الويب لصناعة حرية حقيقية — بأنظمة أفضل، ومهارات أقوى، وتنفيذ ذكي.",
    footer: "ابنِ ما يهم.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];
  const direction = lang === "ar" ? "rtl" : "ltr";

  return (
    <main dir={direction} className={lang === "ar" ? "arabic" : ""}>
      <nav className="nav wrap">
        <a href="#top" className="brand" aria-label="Mohamed Raji home">MR<span>.</span></a>
        <div className="nav-links">
          <a href="#about">{t.nav[0]}</a><a href="#expertise">{t.nav[1]}</a><a href="#vision">{t.nav[2]}</a>
        </div>
        <div className="nav-actions">
          <div className="language" aria-label="Language selector"><button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button><span>/</span><button className={lang === "ar" ? "active" : ""} onClick={() => setLang("ar")}>العربية</button></div>
          <a href="https://mohamedagh8.setmore.com/services/ee8fde78-4e7c-4b05-9cf5-bcf907f3f5d3" target="_blank" rel="noreferrer" className="contact">{t.contact} <b>↗</b></a>
        </div>
      </nav>

      <section id="top" className="hero wrap">
        <div className="hero-top"><p className="eyebrow">{t.eyebrow}</p><p className="availability"><i /> Available for select collaborations</p></div>
        <h1>{t.hero}</h1>
        <div className="hero-bottom">
          <p className="intro">{t.intro}</p>
          <div className="portrait-wrap"><div className="portrait-glow" /><img src="/mohamed-raji.jpg" alt="Mohamed Raji" className="portrait" /></div>
          <a className="scroll" href="#about"><span>↓</span> {t.scroll}</a>
        </div>
      </section>

      <section className="metrics wrap" aria-label="Experience highlights">
        <div><strong>10+</strong><span>{t.stat1}</span></div><div><strong>∞</strong><span>{t.stat2}</span></div><div className="signal"><span>Signal</span><b>●</b><span>ON</span></div>
      </section>

      <section id="about" className="about wrap"><p className="section-kicker">(01) &nbsp; {t.nav[0]}</p><div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div></section>

      <section id="expertise" className="expertise"><div className="wrap"><p className="section-kicker">(02) &nbsp; {t.nav[1]}</p><h2>{t.servicesTitle}</h2><div className="service-list">{t.services.map(([number, name, text]) => <article key={number}><span>{number}</span><h3>{name}</h3><p>{text}</p><b>↗</b></article>)}</div></div></section>

      <section id="vision" className="vision wrap"><p className="section-kicker">(03) &nbsp; {t.nav[2]}</p><p>{t.vision}</p><a href="https://mohamedagh8.setmore.com/services/ee8fde78-4e7c-4b05-9cf5-bcf907f3f5d3" target="_blank" rel="noreferrer">{t.contact} <span>↗</span></a></section>

      <footer className="wrap"><a className="brand" href="#top">MR<span>.</span></a><p>{t.footer}</p><p>© 2026 Mohamed Raji</p></footer>
    </main>
  );
}
