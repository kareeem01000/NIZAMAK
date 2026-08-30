import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { FromIdeaToSystem } from "@/components/FromIdeaToSystem";
import { Services } from "@/components/Services";
import { Industries } from "@/components/Industries";
import { Customization } from "@/components/Customization";
import { ErpSection } from "@/components/ErpSection";
import { Process } from "@/components/Process";
import { WhyNizamak } from "@/components/WhyNizamak";
import { DemoShowcase } from "@/components/DemoShowcase";
import { Ideas } from "@/components/Ideas";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <FromIdeaToSystem />
        <Services />
        <Industries />
        <Customization />
        <ErpSection />
        <DemoShowcase />
        <Process />
        <WhyNizamak />
        <Ideas />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
