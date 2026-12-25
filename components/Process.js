import Image from "next/image";
import { services } from "@/lib/content";
import clamp from "@/public/images/detail-clamp.jpg";
import hopper from "@/public/images/detail-hopper.jpg";

export default function Process() {
  return (
    <section id="process" className="section grid-bg" aria-labelledby="process-title">
      <div className="wrap">
        <p className="tag reveal">Manufacturing</p>
        <h2 id="process-title" className="title reveal">One line. <span>Every stage.</span></h2>

        <div className="screens">
          <figure className="screen reveal" data-tilt>
            <Image src={hopper} alt="Material hopper and injection unit of the moulding machine" sizes="(min-width: 800px) 55vw, 100vw" />
            <figcaption>Material feed &amp; injection</figcaption>
          </figure>
          <figure className="screen reveal" data-tilt>
            <Image src={clamp} alt="Machine control panel beside the clamping unit" sizes="(min-width: 800px) 45vw, 100vw" />
            <figcaption>Control &amp; clamping</figcaption>
          </figure>
        </div>

        <ol className="line">
          {services.map((service, i) => (
            <li key={service.title} className="reveal">
              <div className="card" data-tilt>
                <span className="num" aria-hidden="true">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
