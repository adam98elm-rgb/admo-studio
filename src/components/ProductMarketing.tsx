type Language = "da" | "en";

const content = {
  da: {
    label: "PRODUKTMARKEDSFØRING",
    title: "Byg dit brand. Bliv synlig med kvalitet.",
    description: "Vi bygger dit brand og gør det synligt på en professionel måde. Fra idé og visuel retning til færdig film skaber vi produktindhold, der fremhæver det særlige ved din virksomhed.",
    note: "ET EKSEMPEL PÅ PRODUKTION MED FOKUS PÅ BRAND OG PRODUKT",
  },
  en: {
    label: "PRODUCT MARKETING",
    title: "Build your brand. Get seen professionally.",
    description: "We build your brand and make it visible in a professional way. From the initial idea and visual direction to the finished film, we create product content that brings out what makes your business distinct.",
    note: "AN EXAMPLE OF BRAND- AND PRODUCT-LED PRODUCTION",
  },
} as const;

export default function ProductMarketing({ lang }: { lang: Language }) {
  const t = content[lang];

  return <section className="product-marketing-section" id="product-marketing">
    <div className="product-marketing-copy">
      <div className="section-label">{t.label}</div>
      <h2>{t.title}</h2>
      <p>{t.description}</p>
      <span className="product-marketing-note">{t.note}</span>
    </div>
    <div className="product-marketing-visual">
      <video
        src="/media/product-marketing.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-label={t.note}
      />
    </div>
  </section>;
}
