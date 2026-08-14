import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChipRail from "@/components/ChipRail";
import WhatWeDo from "@/components/WhatWeDo";
import BusinessUnits from "@/components/BusinessUnits";
import Leadership from "@/components/Leadership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export default function Home() {
  return (
    <div className="flex w-full flex-1 justify-center bg-[var(--surface-sunken)]">
      <main className="flex w-full max-w-[1440px] flex-col items-start gap-3 px-6 pb-12 tablet:px-8 desktop:px-6">
        <Header />
        <Hero />
        <ChipRail />
        <WhatWeDo />
        <BusinessUnits />
        <Leadership />
        <Contact />
        <Footer />
      </main>
      <ScrollToTopButton />
    </div>
  );
}
