import { Link, useLocation } from "wouter";
import { Wrench, PhoneCall, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled || menuOpen
          ? "bg-background/95 backdrop-blur-md border-border shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group" data-testid="nav-logo">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif font-bold text-xl leading-none block text-foreground">
              Matoshree
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
              Enterprises
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "hover:text-primary transition-colors",
                location === link.href && "text-primary font-semibold"
              )}
              data-testid={`nav-link-${link.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="tel:+919834796734" className="hidden sm:inline-flex" data-testid="nav-call-button">
            <Button variant="secondary" className="font-semibold gap-2">
              <PhoneCall className="h-4 w-4" />
              98347 96734
            </Button>
          </a>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            data-testid="nav-mobile-menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-lg font-medium py-2 border-b border-border/40 text-foreground/80 hover:text-primary transition-colors",
                location === link.href && "text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:+919834796734" className="mt-2">
            <Button className="w-full gap-2 h-12 text-base">
              <PhoneCall className="h-4 w-4" />
              Call +91 98347 96734
            </Button>
          </a>
          <a
            href="https://wa.me/919834796734?text=Hello%2C%20I%20need%20appliance%20repair%20service"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="w-full gap-2 h-12 text-base border-green-500 text-green-600 hover:bg-green-50">
              WhatsApp Us
            </Button>
          </a>
        </div>
      )}
    </header>
  );
}
