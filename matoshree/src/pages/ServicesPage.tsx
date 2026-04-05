import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Air Conditioner Repair & Service",
    slug: "ac-repair",
    description:
      "We repair all types of ACs — split, window, cassette, and central units. Services include gas refilling, compressor repair, PCB replacement, coil cleaning, and thermostat fixes for all major brands like Voltas, Daikin, Blue Star, LG, and Samsung.",
    image: "/ac-repair.png",
    points: [
      "Split & Window AC repair",
      "Gas/refrigerant refilling",
      "Compressor replacement",
      "Regular servicing & deep cleaning",
      "PCB and thermostat repair",
    ],
  },
  {
    title: "Washing Machine Repair",
    slug: "washing-machine-repair",
    description:
      "Expert repair for front-load, top-load, and semi-automatic washing machines. We fix drum bearing failures, motor issues, water inlet valve problems, and error codes. Brands serviced: LG, Samsung, Whirlpool, IFB, and Bosch.",
    image: "/washing-machine.png",
    points: [
      "Front load & top load repair",
      "Drum and motor replacement",
      "Water pump & inlet valve fix",
      "PCB & control board repair",
      "Door lock and gasket replacement",
    ],
  },
  {
    title: "Refrigerator Repair",
    slug: "refrigerator-repair",
    description:
      "Whether your fridge is not cooling, making noise, or leaking water — our technicians diagnose and fix it fast. We handle single-door, double-door, and side-by-side refrigerators from brands like Godrej, Haier, Whirlpool, Samsung, and LG.",
    image: "/hero-bg.png",
    points: [
      "Cooling & gas refilling issues",
      "Compressor repair & replacement",
      "Thermostat and timer fix",
      "Water dispenser repair",
      "Defrost system repair",
    ],
  },
  {
    title: "Microwave Oven Repair",
    slug: "microwave-repair",
    description:
      "Microwave not heating? Turntable not rotating? Keypad not responding? We repair all models including solo, grill, and convection microwaves from brands like Samsung, LG, IFB, Godrej, and Panasonic.",
    image: null,
    points: [
      "Magnetron replacement",
      "Keypad & display repair",
      "Turntable motor fix",
      "Door latch & switch repair",
      "Heating element replacement",
    ],
  },
  {
    title: "Television Repair",
    slug: "tv-repair",
    description:
      "LED, LCD, OLED, and Smart TV repair at your doorstep. We fix screen issues, backlight failures, HDMI port problems, and software faults for Sony, LG, Samsung, Mi, and other brands.",
    image: null,
    points: [
      "LED backlight repair",
      "Panel & screen replacement",
      "HDMI & port issues",
      "Remote & IR sensor fix",
      "Smart TV software reset",
    ],
  },
  {
    title: "Water Purifier Repair",
    slug: "water-purifier-repair",
    description:
      "Keep your drinking water safe with timely RO service. We replace filters, membranes, and UV lamps, fix leaks, and restore proper water flow for Kent, Aquaguard, Pureit, and other brands.",
    image: null,
    points: [
      "RO membrane replacement",
      "Filter cartridge change",
      "UV lamp replacement",
      "Water flow & pressure fix",
      "Leak detection & repair",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full">
      <SEO
        title="Home Appliance Repair Services | Matoshree Enterprises"
        description="Expert repair services for AC, washing machine, refrigerator, microwave, TV, and water purifier in Pune. Call +91 98347 96734 for same-day service."
        keywords="AC repair Pune, washing machine repair, refrigerator repair, microwave repair, TV repair, water purifier service, appliance repair Pune"
      />
      <Navbar />
      <main className="flex-1 pt-32">
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Our Repair Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Professional home appliance repair for every major brand. We come to you — same day service available across Pune.
            </p>
            <a href="tel:+919834796734">
              <Button size="lg" className="h-14 px-10 text-base gap-2">
                <PhoneCall className="h-5 w-5" />
                Call +91 98347 96734
              </Button>
            </a>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6 space-y-24">
            {services.map((service, index) => (
              <div
                key={service.slug}
                id={service.slug}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
              >
                {service.image ? (
                  <div className="w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full lg:w-1/2 rounded-3xl bg-primary/10 flex items-center justify-center aspect-[4/3] shadow-inner">
                    <div className="text-center text-primary/40 p-8">
                      <div className="text-6xl mb-4">🔧</div>
                      <p className="text-lg font-medium">{service.title}</p>
                    </div>
                  </div>
                )}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                        <span className="text-foreground/90 font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 pt-2">
                    <a href="tel:+919834796734">
                      <Button className="gap-2">
                        <PhoneCall className="h-4 w-4" />
                        Book Repair
                      </Button>
                    </a>
                    <a
                      href={`https://wa.me/919834796734?text=I%20need%20${encodeURIComponent(service.title)}%20service`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="gap-2 border-green-500 text-green-600 hover:bg-green-50">
                        WhatsApp Us
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
