type Language = "da" | "en";

const logos = Array.from({ length: 11 }, (_, index) => `/media/references/reference-${String(index + 1).padStart(2, "0")}.png`);

export default function ReferenceMarquee({ lang }: { lang: Language }) {
  return <section className="reference-section" aria-label={lang === "da" ? "ADMO's referencer" : "ADMO references"}>
    <div className="reference-heading">
      <span>{lang === "da" ? "UDVALGTE REFERENCER" : "SELECTED REFERENCES"}</span>
      <i aria-hidden="true" />
    </div>
    <div className="reference-window">
      <div className="reference-track">
        {[0, 1].map((set) => <div className="reference-set" key={set} aria-hidden={set === 1}>
          {logos.map((src, index) => <div className="reference-logo" key={`${set}-${src}`}>
            <img src={src} alt={set === 0 ? `Referencelogo ${index + 1} fra ADMO` : ""} width="400" height="220" loading={set === 0 && index < 4 ? "eager" : "lazy"} />
          </div>)}
        </div>)}
      </div>
    </div>
  </section>;
}
