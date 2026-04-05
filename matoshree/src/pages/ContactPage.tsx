import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Contact } from "@/components/Contact";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full">
      <SEO
        title="Contact Us | Matoshree Enterprises - Appliance Repair Pune"
        description="Contact Matoshree Enterprises for home appliance repair in Pune. Call +91 98347 96734 or WhatsApp for same-day service. We cover the entire Pune metropolitan region."
        keywords="contact appliance repair Pune, appliance repair phone number Pune, Matoshree contact, same day repair Pune"
      />
      <Navbar />
      <main className="flex-1 pt-32">
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              We're one call away. Reach us by phone, WhatsApp, or fill out the form below and we'll respond within 15 minutes.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <a
                href="tel:+919834796734"
                data-testid="contact-call-card"
                className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center group"
              >
                <div className="h-14 w-14 rounded-full bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-semibold text-lg mb-1">Call Us</div>
                  <div className="text-primary-foreground/80 font-bold text-xl">+91 98347 96734</div>
                </div>
              </a>

              <a
                href="https://wa.me/919834796734?text=Hello%2C%20I%20need%20appliance%20repair%20service"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-card"
                className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-green-500 text-white hover:bg-green-600 transition-colors text-center group"
              >
                <div className="h-14 w-14 rounded-full bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-semibold text-lg mb-1">WhatsApp</div>
                  <div className="text-white/90 font-bold text-xl">+91 98347 96734</div>
                </div>
              </a>

              <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-muted/40 border border-border text-center">
                <div className="h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-semibold text-lg mb-1 text-foreground">Service Area</div>
                  <div className="text-muted-foreground font-medium">Pune Metropolitan Region</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-muted/40 border border-border text-center">
                <div className="h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Clock className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-semibold text-lg mb-1 text-foreground">Working Hours</div>
                  <div className="text-muted-foreground font-medium">Mon–Sun: 8 AM – 8 PM</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
