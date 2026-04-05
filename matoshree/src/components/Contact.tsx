import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Request Received",
        description: "We'll call you back within 15 minutes to confirm your appointment.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
              Ready to get it fixed?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-12 max-w-md">
              Fill out the form and our dispatcher will contact you shortly to schedule a convenient time for your repair.
            </p>

            <div className="space-y-8">
              <a
                href="tel:+919834796734"
                className="flex items-center gap-4 group"
                data-testid="contact-phone-link"
              >
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <Phone className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <div className="text-sm text-primary-foreground/60 font-medium mb-1">Call or WhatsApp</div>
                  <div className="text-xl font-bold text-white">+91 98347 96734</div>
                </div>
              </a>

              <a
                href="https://wa.me/919834796734?text=Hello%2C%20I%20need%20appliance%20repair%20service"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                data-testid="contact-whatsapp-link"
              >
                <div className="h-12 w-12 rounded-full bg-green-500/30 flex items-center justify-center shrink-0 group-hover:bg-green-500/50 transition-colors">
                  <MessageCircle className="h-5 w-5 text-green-300" />
                </div>
                <div>
                  <div className="text-sm text-primary-foreground/60 font-medium mb-1">WhatsApp</div>
                  <div className="text-xl font-bold text-white">Chat with us instantly</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <div className="text-sm text-primary-foreground/60 font-medium mb-1">Service Area</div>
                  <div className="text-lg font-semibold text-white">Pune Metropolitan Region</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-3xl p-8 md:p-10 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Request Service</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="name">Name</label>
                  <Input id="name" required placeholder="Your full name" className="bg-muted/50 border-transparent focus-visible:border-primary" data-testid="input-name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="phone">Phone / WhatsApp</label>
                  <Input id="phone" required type="tel" placeholder="Your phone number" className="bg-muted/50 border-transparent focus-visible:border-primary" data-testid="input-phone" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="appliance">Appliance Type</label>
                <select
                  id="appliance"
                  required
                  defaultValue=""
                  className="flex h-10 w-full items-center justify-between rounded-md border border-transparent bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
                  data-testid="select-appliance"
                >
                  <option value="" disabled>Select appliance</option>
                  <option value="ac">Air Conditioner</option>
                  <option value="fridge">Refrigerator</option>
                  <option value="washing_machine">Washing Machine</option>
                  <option value="microwave">Microwave</option>
                  <option value="tv">Television</option>
                  <option value="water_purifier">Water Purifier</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="issue">Describe the issue</label>
                <Textarea
                  id="issue"
                  required
                  placeholder="E.g., AC is not cooling, makes a rattling noise..."
                  className="min-h-[120px] bg-muted/50 border-transparent focus-visible:border-primary resize-none"
                  data-testid="textarea-issue"
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-12 text-base mt-2 group" data-testid="button-submit">
                {isSubmitting ? "Sending..." : "Send Request"}
                {!isSubmitting && <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
