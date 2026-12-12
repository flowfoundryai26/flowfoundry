import {
  Hero,
  Technology,
  About,
  Industries,
  Approach,
  Process,
  Founder,
  FAQ,
} from "@/components/Editorial";
import ServiceDirectory from "@/components/ServiceDirectory";
import Automation from "@/components/Automation";
import Portfolio from "@/components/Portfolio";
import Consultation from "@/components/Consultation";

export default function Home() {
  return (
    <div className="studio">
      <Hero />
      <Technology />
      <About />
      <ServiceDirectory />
      <Portfolio />
      <Automation />
      <Industries />
      <Approach />
      <Process />
      <Founder />
      <FAQ />
      <Consultation />
    </div>
  );
}
