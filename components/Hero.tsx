import Image from "next/image";
import { couple, dateText, heroImages } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero" aria-label={`${couple.first} and ${couple.second} are getting married`}>
      <div className="hero-media">
        <Image className="hero-d" src={heroImages.desktop} alt={heroImages.alt} fill priority sizes="100vw" />
        <Image className="hero-m" src={heroImages.mobile} alt={heroImages.alt} fill priority sizes="100vw" />
      </div>
      <div className="hl">
        <span className="d">{dateText.short}</span>
        {couple.first}
      </div>
      <div className="hr">&amp; {couple.second}</div>
      <p className="caps hb">Are getting married · {dateText.place}</p>
    </section>
  );
}
