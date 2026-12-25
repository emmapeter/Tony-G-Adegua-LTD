import Image from "next/image";
import QuoteLink from "./QuoteLink";

export default function Finished() {
  return (
    <section className="section" aria-labelledby="finished-title">
      <div className="wrap finished">
        <div>
          <p className="tag reveal">Finished product</p>
          <h2 id="finished-title" className="title reveal">Spoons, <span>ready to go.</span></h2>
          <p className="reveal">Our disposable plastic spoons as they come out of production. Tell us the size, colour and quantity you need.</p>
          <p className="reveal"><QuoteLink product="Disposable plastic spoons" /></p>
        </div>
        <figure className="finished-photo reveal">
          <Image src="/images/spoons.jpg" alt="A sack filled with bundles of purple, lime and green disposable plastic spoons arranged in circles" width={1448} height={1086} sizes="(min-width: 900px) 60vw, 100vw" />
        </figure>
      </div>
    </section>
  );
}
