import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full relative">
      <SEO
        title="Matoshree Enterprises | Home Appliance Repair Services in Pune"
        description="Matoshree Enterprises offers expert AC, washing machine, refrigerator, microwave, TV, and water purifier repair in Pune. Call +91 98347 96734 for same-day service."
        keywords="home appliance repair Pune, AC repair, washing machine repair, refrigerator repair, same day appliance repair Pune"
      />
      <div className="noise-overlay" />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
