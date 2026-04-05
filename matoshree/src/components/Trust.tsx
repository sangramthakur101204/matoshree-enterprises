import { CheckCircle2 } from "lucide-react";

export function Trust() {
  return (
    <section id="why-us" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full relative">
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative">
              <img 
                src="/washing-machine.png" 
                alt="Washing machine repair" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Decorative block */}
            <div className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-3xl hidden md:block max-w-[240px]">
              <div className="text-4xl font-bold text-secondary-foreground mb-2">15+</div>
              <div className="text-secondary-foreground/90 font-medium leading-tight">Years of trusted neighborhood service</div>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Not just another repair company.
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We know how stressful a broken appliance can be. Our goal isn't just to fix your machine; it's to earn your trust so we're the only number you ever need to call. No upselling, no hidden fees, just honest work.
            </p>

            <div className="space-y-4">
              {[
                "Transparent, upfront pricing before we start",
                "Clean uniforms and shoe covers to protect your home",
                "Genuine OEM replacement parts",
                "Fully licensed and insured technicians"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-secondary/20 p-1 rounded-full">
                    <CheckCircle2 className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="text-lg font-medium text-foreground/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
