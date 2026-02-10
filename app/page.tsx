import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/section/Hero";
import { VideoDemo } from "@/components/section/VideoDemo";
import { TrustedPartners } from "@/components/section/TrustedPartners";
// import { GWPromo } from "@/components/section/GWPromo";
import { WorkspaceIncludes } from "@/components/section/WorkspaceIncludes";
import { PricingFeatures } from "@/components/section/PricingFeatures";
import { DriveFeatures } from "@/components/section/DriveFeatures";
import { FAQ } from "@/components/section/FAQ";
import { SalesContact } from "@/components/section/SalesContact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoDemo />
        <TrustedPartners />
        {/* <GWPromo /> */}
        <WorkspaceIncludes />
        <PricingFeatures />
        <DriveFeatures />
        <FAQ />
        <SalesContact />
      </main>
      <Footer />
    </>
  );
}
