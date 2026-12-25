import { company } from "@/lib/company";
import { strengths } from "@/lib/content";

export default function Strength() {
  return (
    <section id="strength" className="section strength" aria-labelledby="strength-title">
      <div className="wrap">
        <p className="tag reveal">Why Tony G. Adegua</p>
        <h2 id="strength-title" className="title reveal">Built on <span>experience.</span></h2>
        <p className="lead reveal">
          A leading Nigeria-based company in manufacturing and plastic production, committed to supporting local
          industries with cost-effective solutions and skilled Nigerian professionals.
        </p>

        <ul className="stats">
          <li className="reveal">
            <strong><span data-count={company.experience}>{company.experience}</span>+</strong>
            Years of experience
          </li>
          <li className="reveal">
            <strong><span data-count="100">100</span>s</strong>
            Of successful industrial projects
          </li>
          <li className="reveal">
            <strong><span data-count="2">2</span>×</strong>
            Best Industry Award, 2017 &amp; 2018
          </li>
        </ul>

        <ul className="why">
          {strengths.map((item) => (
            <li key={item.title} className="reveal">
              <div className="card glow" data-tilt>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
