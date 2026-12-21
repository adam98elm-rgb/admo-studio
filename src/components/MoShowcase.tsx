import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Music2, Phone } from "lucide-react";
import { useRef } from "react";
import { moInstagramPosts } from "@/data/moInstagramPosts";

type Language = "da" | "en";

const getInstagramEmbedUrl = (url: string) => {
  const reelId = url.match(/\/reel\/([^/?]+)/)?.[1];
  return reelId ? `https://www.instagram.com/reel/${reelId}/embed/` : url;
};

const content = {
  da: {
    label: "INFLUENCER & PARTNER",
    title: "Mød Mo Salah",
    intro: "Mo er indholdsskaber og influencer. Virksomheder kan samarbejde med ham om sponsoreret indhold, partnerskaber og kampagner.",
    follow: "FØLG PÅ INSTAGRAM",
    followTikTok: "FØLG PÅ TIKTOK",
    booking: "BOOK MO TIL EN KAMPAGNE",
    call: "RING: +45 31 68 49 00",
    posts: "UDVALGT INDHOLD",
    emptyTitle: "Udvalgt indhold på vej",
    emptyText: "Her vises godkendte opslag, Reels eller videoer fra Mo. Indhold tilføjes manuelt, så hvert opslag linker direkte til originalen.",
    view: "SE ORIGINALT OPSLAG",
    creator: "INDHOLDSSKABER · INFLUENCER",
  },
  en: {
    label: "INFLUENCER & PARTNER",
    title: "Meet Mo Salah",
    intro: "Mo is a content creator and influencer. Brands can work with him on sponsored content, partnerships and influencer campaigns.",
    follow: "FOLLOW ON INSTAGRAM",
    followTikTok: "FOLLOW ON TIKTOK",
    booking: "BOOK MO FOR A CAMPAIGN",
    call: "CALL: +45 31 68 49 00",
    posts: "SELECTED CONTENT",
    emptyTitle: "Selected content coming soon",
    emptyText: "Approved posts, Reels or videos from Mo will appear here. Content is added manually, with each item linking to the original post.",
    view: "VIEW ORIGINAL POST",
    creator: "CONTENT CREATOR · INFLUENCER",
  },
} as const;

export default function MoShowcase({ lang }: { lang: Language }) {
  const t = content[lang];
  const postsRef = useRef<HTMLDivElement>(null);

  const scrollPosts = (direction: -1 | 1) => {
    postsRef.current?.scrollBy({ left: direction * postsRef.current.clientWidth * 0.8, behavior: "smooth" });
  };

  return <section id="influencers" className="mo-showcase dark-section">
    <div className="section-label">05 / {t.label}</div>
    <div className="mo-showcase-heading">
      <div>
        <p className="mo-showcase-role">{t.creator}</p>
        <h2>{t.title}</h2>
        <a className="mo-handle" href="https://www.instagram.com/cheftest1/" target="_blank" rel="noreferrer">@cheftest1</a>
      </div>
      <div className="mo-showcase-copy">
        <p>{t.intro}</p>
        <div className="mo-social-links">
          <a className="button button-light" href="https://www.instagram.com/cheftest1/" target="_blank" rel="noreferrer"><Instagram size={15}/>{t.follow}<ArrowUpRight size={15}/></a>
          <a className="button button-outline" href="https://www.tiktok.com/@mohammedsalah320?_r=1&_t=ZN-9CCaV79qvop" target="_blank" rel="noreferrer"><Music2 size={15}/>{t.followTikTok}<ArrowUpRight size={15}/></a>
        </div>
      </div>
    </div>

    <div className="mo-posts-toolbar"><div className="mo-content-head"><span>{t.posts}</span><span>{String(moInstagramPosts.length).padStart(2, "0")}</span></div>{moInstagramPosts.length > 1 && <div className="mo-carousel-controls"><button type="button" aria-label={lang === "da" ? "Forrige opslag" : "Previous post"} onClick={() => scrollPosts(-1)}><ArrowLeft size={17}/></button><button type="button" aria-label={lang === "da" ? "Næste opslag" : "Next post"} onClick={() => scrollPosts(1)}><ArrowRight size={17}/></button></div>}</div>
    {moInstagramPosts.length ? <div ref={postsRef} className="mo-post-grid" role="region" aria-label={`${t.posts} — ${lang === "da" ? "swajp for at se flere opslag" : "swipe to browse posts"}`} tabIndex={0}>{moInstagramPosts.map((post, index) => <article className="mo-post-card" key={`${post.instagramUrl}-${index}`}>
      <div className={`mo-post-media ${post.type === "instagram" ? "is-instagram-embed" : ""}`}>
        {post.type === "instagram" ? <iframe title={post.title} src={getInstagramEmbedUrl(post.instagramUrl)} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/> : post.type === "video" ? <video src={post.src} muted loop autoPlay playsInline preload="metadata"/> : <img src={post.src} alt={post.title} width="600" height="750" loading="lazy"/>}
      </div>
      <div className="mo-post-caption"><a href={post.instagramUrl} target="_blank" rel="noreferrer">{t.view}<ArrowUpRight size={14}/></a></div>
    </article>)}</div> : <div className="mo-empty-state"><div className="mo-empty-mark"><Instagram size={25}/></div><div><h3>{t.emptyTitle}</h3><p>{t.emptyText}</p></div><span>CHEFTEST1 / INSTAGRAM</span></div>}

    <div className="mo-booking-row"><p>{t.intro}</p><div className="mo-book-actions"><a className="text-link light-link" href="#contact">{t.booking}<ArrowRight size={16}/></a><a className="mo-phone-link" href="tel:+4531684900"><Phone size={15}/>{t.call}</a></div></div>
  </section>;
}
