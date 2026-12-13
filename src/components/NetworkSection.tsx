type Language = "da" | "en";

const copy = {
  da: {
    label: "EN SAMLET LØSNING",
    title: "Flere muligheder. Én stærk partner.",
    body: "Vi samler strategi, markedsføring, professionel produktion, sociale medier, web og rådgivning i én helhedsløsning til virksomheder. Gennem et bredt netværk på tværs af små og store virksomheder skaber vi også relevante B2B-forbindelser og win-win-samarbejder, der giver værdi for alle parter.",
    items: ["Fra strategi til færdigt indhold", "Netværk på tværs af virksomhedsstørrelser", "B2B-samarbejder med fælles værdi"],
  },
  en: {
    label: "ONE CONNECTED SOLUTION",
    title: "More possibilities. One trusted partner.",
    body: "We bring strategy, marketing, professional production, social media, web and consulting together in one complete solution for businesses. Through a broad network spanning small and large companies, we also create relevant B2B connections and win-win partnerships that bring value to everyone involved.",
    items: ["From strategy to finished content", "A network across business sizes", "B2B partnerships built on shared value"],
  },
} as const;

export default function NetworkSection({ lang }: { lang: Language }) {
  const t = copy[lang];
  return <section className="network-section">
    <div className="section-label">{t.label}</div>
    <div className="network-content">
      <div><h2>{t.title}</h2><p>{t.body}</p></div>
      <ul>{t.items.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul>
    </div>
  </section>;
}
