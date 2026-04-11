import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProblemSolution from "./components/ProblemSolution.jsx";
import Services from "./components/Services.jsx";
import Industries from "./components/Industries.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import WorkGallery from "./components/WorkGallery.jsx";
import Differentials from "./components/Differentials.jsx";
import Process from "./components/Process.jsx";
import CtaBanner from "./components/CtaBanner.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFab from "./components/WhatsAppFab.jsx";
import {
  brand,
  navLinks,
  heroContent,
  problemSolution,
  serviceBlocks,
  industries,
  caseStudies,
  workGallery,
  differentials,
  processSteps,
  ctaStrong,
  footerLinks,
} from "./data/siteContent.js";

export default function App() {
  const waText = encodeURIComponent(
    "Hola, quiero coordinar un diagnóstico. Empresa: ___. Objetivo: ___."
  );
  const whatsappHref = `https://wa.me/${brand.whatsappE164}?text=${waText}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header brandName={brand.name} logoUrl={brand.logoUrl} links={navLinks} />
      <main>
        <Hero
          eyebrow={heroContent.eyebrow}
          headline={heroContent.headline}
          subheadline={heroContent.subheadline}
          primaryCta={heroContent.primaryCta}
          secondaryCta={heroContent.secondaryCta}
          stats={heroContent.stats}
        />
        <ProblemSolution
          title={problemSolution.title}
          problems={problemSolution.problems}
          solutions={problemSolution.solutions}
        />
        <Services blocks={serviceBlocks} />
        <WorkGallery items={workGallery} />
        <Industries industries={industries} />
        <CaseStudies cases={caseStudies} />
        <Differentials items={differentials} />
        <Process steps={processSteps} />
        <CtaBanner
          headline={ctaStrong.headline}
          subtext={ctaStrong.subtext}
          buttonLabel={ctaStrong.buttonLabel}
          href={ctaStrong.href}
        />
        <Contact email={brand.email} phoneDisplay={brand.phoneDisplay} whatsappE164={brand.whatsappE164} />
      </main>
      <Footer
        brandName={brand.name}
        slogan={brand.slogan}
        logoUrl={brand.logoUrl}
        address={brand.address}
        email={brand.email}
        social={footerLinks.social}
      />
      <WhatsAppFab href={whatsappHref} label="Abrir WhatsApp" />
    </div>
  );
}
