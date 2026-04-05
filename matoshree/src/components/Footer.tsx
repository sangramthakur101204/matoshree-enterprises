import { Wrench, Phone, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-14">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-xl leading-none block">Matoshree</span>
                <span className="text-[10px] uppercase tracking-widest text-background/60 font-semibold">Enterprises</span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Trusted home appliance repair services in Pune since 2005. Honest work, fair prices, and a team you can rely on.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-background/70">
              <li><Link href="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-secondary transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <div className="space-y-4">
              <a
                href="tel:+919834796734"
                className="flex items-center gap-3 text-background/70 hover:text-secondary transition-colors"
                data-testid="footer-call-link"
              >
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                <span>+91 98347 96734</span>
              </a>
              <a
                href="https://wa.me/919834796734?text=Hello%2C%20I%20need%20appliance%20repair%20service"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-background/70 hover:text-secondary transition-colors"
                data-testid="footer-whatsapp-link"
              >
                <MessageCircle className="h-4 w-4 text-secondary shrink-0" />
                <span>WhatsApp Us</span>
              </a>
              <p className="text-background/60 text-sm pt-1">
                Service area: Pune Metropolitan Region<br />
                Hours: Mon–Sun, 8 AM – 8 PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-6 text-center text-background/50 text-sm">
          © {new Date().getFullYear()} Matoshree Enterprises. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
