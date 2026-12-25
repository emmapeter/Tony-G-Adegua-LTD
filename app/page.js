import Contact from "@/components/Contact";
import Finished from "@/components/Finished";
import Forge from "@/components/Forge";
import Fx from "@/components/Fx";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Strength from "@/components/Strength";
import Team from "@/components/Team";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Forge />
      <Finished />
      <Process />
      <Strength />
      <Team />
      <Contact />
      <Fx />
    </>
  );
}
