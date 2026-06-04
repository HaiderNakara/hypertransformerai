import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Problem } from "@/components/Problem";
import { Advantage } from "@/components/Advantage";
import { Services } from "@/components/Services";
import { Industries } from "@/components/Industries";
import { Experts } from "@/components/Experts";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <Problem />
      <Advantage />
      <Services />
      <Industries />
      <Experts />
      <WhyUs />
      <Process />
      <Results />
      <Contact />
    </>
  );
}
