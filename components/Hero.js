import Image from "next/image";
import { company } from "@/lib/company";
import factory from "@/public/images/factory.jpg";

// Positions are percentages of the photo, so the markers stay on the machine.
const spots = [
  { x: 33.5, y: 41, label: "Safety door" },
  { x: 45, y: 43, label: "Control panel" },
  { x: 77.3, y: 19, label: "Material hopper" },
  { x: 69, y: 49, label: "Injection unit" },
];

function Letters({ text, start = 0 }) {
  let n = start;
  return text.split(" ").map((word, w) => (
    <span className="word" key={w}>
      {[...word].map((letter, i) => (
        <span className="letter" key={i} style={{ "--n": n++ }}>{letter}</span>
      ))}
    </span>
  ));
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-view">
        <div className="stage">
          <Image
            src={factory}
            alt="Sonly SP 180 injection moulding machine with an orange safety door and white material hopper on a brightly lit factory floor"
            fill
            priority
            sizes="(max-width: 760px) 140vw, 115vw"
            quality={90}
          />
          {spots.map((spot, i) => (
            <span key={spot.label} className="spot" aria-hidden="true" style={{ left: `${spot.x}%`, top: `${spot.y}%`, "--i": i }}>
              <b />
              <em>{spot.label}</em>
            </span>
          ))}
        </div>
        <div className="shutters" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ "--i": i }} />)}
        </div>
        <div className="scan" aria-hidden="true" />
      </div>

      <div className="hero-copy wrap">
        <p className="tag">{company.slogan}</p>
        <h1 id="hero-title" aria-label="Raw in. Quality out.">
          <span aria-hidden="true" className="line-one"><Letters text="Raw in." /></span>
          <span aria-hidden="true" className="line-two"><Letters text="Quality out." start={6} /></span>
        </h1>
        <p className="hero-lead">
          {company.name} turns raw material into precision-finished plastic products, including pellets, disposable spoons and buckets, in Ogun
          State, Nigeria.
        </p>
        <div className="actions">
          <a className="btn btn-red" href="#contact" data-magnetic>Request a Quote</a>
          <a className="btn btn-line" href="#contact-details" data-magnetic>Contact Us</a>
        </div>
      </div>
    </section>
  );
}
