import {
  Snowflake,
  Wind,
  Tv,
  Droplets,
  ChefHat,
  Waves,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Link } from "wouter";

const services = [
  {
    title: "Air Conditioners",
    description: "Split, window, and central AC repair, servicing, and gas refilling.",
    icon: Wind,
    image: "/ac-repair.png",
    href: "/services#ac-repair",
  },
  {
    title: "Refrigerators",
    description: "Cooling issues, compressor replacement, and routine maintenance.",
    icon: Snowflake,
    image: "/hero-bg.png",
    href: "/services#refrigerator-repair",
  },
  {
    title: "Washing Machines",
    description: "Front load, top load, and semi-automatic washer repairs.",
    icon: Waves,
    image: "/washing-machine.png",
    href: "/services#washing-machine-repair",
  },
  {
    title: "Microwaves",
    description: "Heating problems, keypad issues, and magnetron replacement.",
    icon: ChefHat,
    image: null,
    href: "/services#microwave-repair",
  },
  {
    title: "Water Purifiers",
    description: "Filter changes, RO membrane replacement, and leak fixes.",
    icon: Droplets,
    image: null,
    href: "/services#water-purifier-repair",
  },
  {
    title: "Televisions",
    description: "LED, LCD, and Smart TV panel repair and audio issues.",
    icon: Tv,
    image: null,
    href: "/services#tv-repair",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Expert repairs for every appliance
          </h2>
          <p className="text-lg text-muted-foreground">
            We service all major brands and models. If it&apos;s broken, we can fix it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link key={index} href={service.href}>
              <Card
                data-testid={`service-card-${index}`}
                className="group hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-background/50 backdrop-blur-sm border-border/50 overflow-hidden cursor-pointer h-full"
              >
                {service.image && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground/80">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <span className="inline-flex items-center gap-2 text-primary font-semibold hover:underline cursor-pointer">
              View all services &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
