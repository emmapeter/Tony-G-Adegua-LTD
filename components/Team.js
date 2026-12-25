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
            <Image src="/images/team/engineer.webp" alt="The company engineer" width={910} height={1448} sizes="(min-width: 760px) 360px, 80vw" />
          </div>
          <div className="eng-text">
            <p className="tag">On the factory side</p>
            <h3>Company Engineer</h3>
            <p>Part of the engineering team at Tony G. Adegua L.T.D.</p>
          </div>
        </div>
        <ul className="team">
          {team.map((person) => (
            <li key={person.name} className="reveal">
              <div className="person" data-tilt>
                <Image src={`/images/team/${person.photo}.jpg`} alt={person.name} width={400} height={500} sizes="(min-width: 900px) 25vw, 50vw" />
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
