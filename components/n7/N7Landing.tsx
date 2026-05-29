"use client";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Solutions from "@/components/sections/Solutions";
import CloudBanking from "@/components/sections/CloudBanking";
import CoreBanking from "@/components/sections/CoreBanking";
import CtaBanner from "@/components/sections/CtaBanner";
import Marquee from "@/components/sections/Marquee";
import DigitalBanking from "@/components/sections/DigitalBanking";
import Insights from "@/components/sections/Insights";
import CaseStudies from "@/components/sections/CaseStudies";
import SimpleCta from "@/components/sections/SimpleCta";
import Footer from "@/components/sections/Footer";

export default function N7Landing() {
  return (
    <div style={{ background: "#000D12", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <Solutions />
      <CloudBanking />
      <CoreBanking />
      <CtaBanner />
      <Marquee />
      <DigitalBanking />
      <Insights />
      <CaseStudies />
      <SimpleCta />
      <Footer />
    </div>
  );
}
