type Language = "da" | "en";

const translations = {
  da: {
    workLabel: "UDVALGTE ARBEJDER",
    professionalLabel: "PROFESSIONEL FILM",
    professionalTitle: "Et stærkt brand skal kunne ses.",
    professionalText: "Førstehåndsindtrykket betyder noget. Professionel film gør det lettere at vise, hvem I er, skabe tillid og udvikle et genkendeligt brand. Når jeres virksomhed bliver præsenteret med kvalitet og en tydelig fortælling, bliver den også lettere at huske.",
    socialLabel: "SOCIALT INDHOLD",
    socialTitle: "Skab organisk vækst på TikTok og Instagram.",
    socialText: "Vi har erfaring med TikToks og Instagrams algoritmer og bruger den viden til at skabe en tydelig retning for jeres konto. Med relevant, platformstilpasset indhold arbejder vi for organisk vækst, større synlighed og et engageret publikum — uden tomme løfter eller købte genveje.",
    productLabel: "PRODUKTMARKEDSFØRING",
    productTitle: "Et stærkt brand fortjener at blive set.",
    productDescription: "Vi bygger dit brand og gør det synligt på en professionel måde.",
  },
  en: {
    workLabel: "SELECTED WORK",
    professionalLabel: "PROFESSIONAL FILM",
    professionalTitle: "A strong brand deserves to be seen.",
    professionalText: "First impressions matter. Professional film helps show who you are, build trust and develop a recognisable brand. When your business is presented with quality and a clear story, it becomes easier to remember.",
    socialLabel: "SOCIAL CONTENT",
    socialTitle: "Build organic growth on TikTok and Instagram.",
    socialText: "We understand TikTok and Instagram algorithms and use that experience to give your account a clear direction. With relevant, platform-native content, we work towards organic growth, greater visibility and an engaged audience — without empty promises or paid shortcuts.",
    productLabel: "PRODUCT MARKETING",
    productTitle: "A strong brand deserves to be seen.",
    productDescription: "We build your brand and make it visible in a professional way.",
  },
} as const;

export default function WorkSection({ lang }: { lang: Language }) {
  const t = translations[lang];

  return <>
    <section className="professional-film-section">
      <div className="professional-film-copy">
        <div className="section-label">{t.professionalLabel}</div>
        <h2>{t.professionalTitle}</h2>
        <p>{t.professionalText}</p>
      </div>
      <div className="work-section light-section" id="work">
        <div className="section-label">03 / {t.workLabel}</div>
        <h2 className="sr-only">{t.workTitle}</h2>
        <div className="brand-film-grid">
          <div className="brand-film-media"><video src="/media/admo-cars.mp4" controls muted loop autoPlay playsInline preload="metadata" aria-label={lang === "da" ? "Professionel kampagnefilm" : "Professional campaign film"}/></div>
          <div className="brand-film-media food-film-media"><video src="/media/food-cinematic.mp4" controls muted loop autoPlay playsInline preload="metadata" aria-label={lang === "da" ? "Professionel madfilm" : "Professional food film"}/></div>
        </div>
      </div>
    </section>
    <section className="social-content-section">
      <div className="social-content-copy">
        <div className="section-label">{t.socialLabel}</div>
        <h2>{t.socialTitle}</h2>
        <p>{t.socialText}</p>
      </div>
      <div className="social-content-aside"><img src="/media/admo-logo.png" alt="ADMO Studio — markedsføring og indholdsproduktion" width="340" height="144" loading="lazy"/><span>STRATEGI · INDHOLD · ORGANISK VÆKST</span></div>
    </section>
    <section className="product-marketing-section" aria-labelledby="product-marketing-title">
      <div className="product-marketing-copy">
        <span className="section-label">{t.productLabel}</span>
        <h2 id="product-marketing-title">{t.productTitle}</h2>
        <p>{t.productDescription}</p>
      </div>
      <div className="product-marketing-video">
        <video src="/media/product.mp4" autoPlay muted loop playsInline preload="metadata" tabIndex={-1} aria-label={t.productTitle} onContextMenu={(event) => event.preventDefault()} />
      </div>
    </section>
  </>;
}
