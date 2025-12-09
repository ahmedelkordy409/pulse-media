import Navbar from "@/components/ui/navbar";
import Hero from "@/components/sections/hero";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/services";
import WhyUs from "@/components/sections/WhyUs";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <Stats />
      <Services />
      <WhyUs />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
