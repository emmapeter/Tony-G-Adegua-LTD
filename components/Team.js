import Image from "next/image";
import { team } from "@/lib/content";

export default function Team() {
  return (
    <section id="team" className="section grid-bg" aria-labelledby="team-title">
      <div className="wrap">
        <p className="tag reveal">Our team</p>
        <h2 id="team-title" className="title reveal">The people <span>behind it.</span></h2>
        <div className="eng reveal">
          <div className="eng-photo">
            <Image src="/images/team/morison.jpg" alt="Mr. Morison Ogbebor" width={400} height={500} sizes="(min-width: 760px) 360px, 80vw" />
          </div>
          <div className="eng-text">
            <p className="tag">Founder</p>
            <h3>Mr. Morison Ogbebor</h3>
            <p>Founder of Tony G. Adegua L.T.D.</p>
          </div>
        </div>
        <ul className="team">
          {team.map((person) => (
            <li key={person.name} className="reveal">
              <div className="person" data-tilt>
                <Image src={`/images/team/${person.photo}.${person.extension || "jpg"}`} alt={person.name} width={400} height={500} sizes="(min-width: 900px) 25vw, 50vw" className={person.photo === "engineer" ? "engineer-portrait" : undefined} />
                <div>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
