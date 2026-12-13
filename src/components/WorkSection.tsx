import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Language = "da" | "en";

const translations = {
  da: {
    label: "UDVALGTE ARBEJDER",
    title: "Professionel film. Indhold med formål.",
    note: "Eksempler fra forskellige brancher – ikke en begrænsning af, hvem vi arbejder med.",
    filters: ["Alle", "Professionelle brandfilm", "TikTok & kortformat"],
    filmTag: "PROFESSIONEL VIDEO",
    car: "Bilfilm",
    food: "Madfilm",
    filmDescription: "Professionel produktion, der styrker virksomhedens identitet, fortælling og visuelle udtryk.",
    filmNote: "De viste film er eksempler på produktionstilgang – ADMO arbejder på tværs af brancher.",
    socialTitle: "TikTok og kortformat",
    socialText: "Et andet format med et andet formål: hurtigt, platformstilpasset indhold, der skaber nærvær og løbende synlighed. TikTok-indhold er ikke det samme som en professionel brandfilm – vi udvikler begge dele med den rette retning.",
    socialTag: "SOCIALT INDHOLD",
    socialNote: "Flere eksempler på kortformat indhold tilføjes, når materialet er klar til visning.",
    productLabel: "PRODUKTMARKEDSFØRING",
    productTitle: "Et stærkt brand fortjener at blive set.",
    productDescription: "Vi bygger dit brand og gør det synligt på en professionel måde.",
  },
  en: {
    label: "SELECTED WORK",
    title: "Professional films. Content with purpose.",
    note: "Examples from different industries — not a limit on the clients we work with.",
    filters: ["All", "Professional brand films", "TikTok & short-form"],
    filmTag: "PROFESSIONAL VIDEO",
    car: "Automotive film",
    food: "Food film",
    filmDescription: "Professional production that strengthens a business’s identity, story and visual presence.",
    filmNote: "These films show our production approach — ADMO works across industries.",
    socialTitle: "TikTok & short-form",
    socialText: "A different format with a different purpose: fast, platform-native content for connection and consistent visibility. TikTok content is not the same as a professional brand film — we create both with the right direction.",
    socialTag: "SOCIAL CONTENT",
    socialNote: "More short-form examples will be added when material is ready to share.",
    productLabel: "PRODUCT MARKETING",
    productTitle: "A strong brand deserves to be seen.",
    productDescription: "We build your brand and make it visible in a professional way.",
  },
} as const;

export default function WorkSection({ lang }: { lang: Language }) {
  const [filter, setFilter] = useState(0);
  const t = translations[lang];
  const showFilms = filter !== 2;
  const showSocial = filter !== 1;

  return <><section className="work-section light-section" id="work">
    <div className="section-label">03 / {t.label}</div>
    <div className="section-heading">
      <h2>{t.title}</h2>
      <span className="work-note">{t.note}</span>
    </div>
    <div className="filters" role="group" aria-label={lang === "da" ? "Filtrer portfolio" : "Filter portfolio"}>
      {t.filters.map((item, index) => <button key={item} type="button" className={filter === index ? "selected" : ""} aria-pressed={filter === index} onClick={() => setFilter(index)}>{item}</button>)}
    </div>
    <div className="film-intro"><span>{t.filmTag}</span><p>{t.filmDescription}</p></div>
    {showFilms && <div className="brand-film-grid">
      <article className="brand-film-card">
        <div className="brand-film-media"><video src="/media/admo-cars.mp4" controls muted loop playsInline preload="metadata" aria-label={t.car}/><span className="media-kind">{t.filmTag}</span></div>
        <div className="brand-film-caption"><div><h3>{t.car}</h3><p>{t.filmDescription}</p></div><span>01 / 02</span></div>
      </article>
      <article className="brand-film-card">
        <div className="brand-film-media"><iframe src="https://drive.google.com/file/d/15Wxz4Pyjf13FnJyilUTdYplU6kaLtWdn/preview" title={t.food} loading="lazy" allow="autoplay; fullscreen" allowFullScreen/><span className="media-kind">{t.filmTag}</span></div>
        <div className="brand-film-caption"><div><h3>{t.food}</h3><p>{t.filmDescription}</p></div><span>02 / 02</span></div>
      </article>
    </div>}
    {showFilms && <p className="work-footnote">{t.filmNote}</p>}
    {showSocial && <article className="short-form-panel">
      <div className="short-form-copy"><span className="section-label">{t.socialTag}</span><h3>{t.socialTitle}</h3><p>{t.socialText}</p></div>
      <div className="short-form-note"><span>02 — {t.socialTag}</span><p>{t.socialNote}</p></div>
    </article>}
    </section>
    <section className="product-marketing-section" aria-labelledby="product-marketing-title">
      <div className="product-marketing-copy">
        <span className="section-label">{t.productLabel}</span>
        <h2 id="product-marketing-title">{t.productTitle}</h2>
        <p>{t.productDescription}</p>
      </div>
      <div className="product-marketing-video">
        <video src="/media/product.mp4" autoPlay muted loop playsInline preload="metadata" tabIndex={-1} aria-label={t.productTitle} onContextMenu={(event) => event.preventDefault()} />
        <span>{lang === "da" ? "EKSEMPEL · PRODUKTVIDEO" : "EXAMPLE · PRODUCT VIDEO"}</span>
      </div>
    </section></>;
}
