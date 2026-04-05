import { Button } from "./ui/button";
import { ArrowRight, Star, ShieldCheck, Clock, PhoneCall } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 z-10" />
        <img
          src="/hero-bg.png"
          alt="Professional technician repairing refrigerator"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground font-medium text-sm mb-6 border border-secondary/30">
            <Star className="h-4 w-4 fill-secondary text-secondary" />
            <span>Trusted Local Repair Experts Since 2005</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-[1.1] mb-6">
            We fix it right,<br />
            <span className="text-primary">the first time.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            Reliable, honest, and fast home appliance repair. From refrigerators to washing machines, Matoshree Enterprises brings expert service straight to your door without the hidden fees.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 gap-2 group" data-testid="hero-schedule-btn">
                Schedule a Repair
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="tel:+919834796734" data-testid="hero-call-btn">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-14 px-8 bg-background/50 backdrop-blur-sm gap-2">
                <PhoneCall className="h-4 w-4" />
                Call +91 98347 96734
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-border/50">
            <div>
              <div className="flex items-center gap-2 text-foreground font-semibold mb-1">
                <ShieldCheck className="h-5 w-5 text-secondary" />
                90-Day Warranty
              </div>
              <p className="text-sm text-muted-foreground">On all parts &amp; labor</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-foreground font-semibold mb-1">
                <Clock className="h-5 w-5 text-secondary" />
                Same Day Service
              </div>
              <p className="text-sm text-muted-foreground">For emergencies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
