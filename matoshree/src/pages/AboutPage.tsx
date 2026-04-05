import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CheckCircle2, Award, Users, Clock, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Years of Experience", value: "15+" },
  { label: "Happy Customers", value: "5000+" },
  { label: "Appliances Fixed", value: "20,000+" },
  { label: "Service Areas", value: "25+" },
];

const values = [
  {
    icon: Award,
    title: "Quality You Can Count On",
    description:
      "We use only genuine OEM parts from authorised suppliers. Every repair is backed by a 90-day warranty on parts and labor.",
  },
  {
    icon: Users,
    title: "Trained & Certified Technicians",
    description:
      "Our team is made up of experienced, certified technicians who undergo regular training to stay up to date with the latest appliance technology.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description:
      "We respect your schedule. Our technicians arrive on time, diagnose quickly, and complete most repairs within the same visit.",
  },
  {
    icon: Wrench,
    title: "Transparent Pricing",
    description:
      "No hidden fees. You'll receive an upfront quote before we begin any work. What we quote is what you pay — nothing more.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full">
      <SEO
        title="About Us | Matoshree Enterprises - Trusted Appliance Repair in Pune"
        description="Matoshree Enterprises has been providing trusted home appliance repair services in Pune since 2005. Learn about our team, values, and commitment to quality."
        keywords="Matoshree Enterprises, appliance repair Pune, about us, trusted repair service Pune"
      />
      <Navbar />
      <main className="flex-1 pt-32">
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              About Matoshree Enterprises
            </h1>
            <p className="text-xl text-muted-foreground">
              Since 2005, we have been Pune's most trusted name in home appliance repair — built on honesty, skill, and genuine care for every customer.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="w-full lg:w-1/2">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="/washing-machine.png"
                    alt="Matoshree Enterprises technician at work"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Our Story
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Matoshree Enterprises was founded in 2005 with a simple mission: provide honest, reliable, and affordable appliance repair to every household in Pune. What started as a small local business has grown into a team of skilled technicians trusted by thousands of families across the city.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe a broken appliance shouldn't mean stress or being overcharged. Our technicians arrive in uniform, explain the problem in plain language, and fix it right — often in a single visit. No upselling, no surprise bills.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href="tel:+919834796734">
                    <Button size="lg" className="h-12 px-8 gap-2">
                      Call Us Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
                Why customers choose us
              </h2>
              <p className="text-lg text-muted-foreground">
                We've built our reputation one honest repair at a time.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value) => (
                <div key={value.title} className="flex gap-6 p-8 rounded-2xl bg-muted/30 border border-border/50">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Brands we service
            </h2>
            <p className="text-muted-foreground mb-10">
              We are experienced with all major appliance brands available in India.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["LG", "Samsung", "Whirlpool", "Godrej", "Haier", "Voltas", "Daikin", "Blue Star", "IFB", "Bosch", "Panasonic", "Sony", "Mi", "Pureit", "Kent", "Aquaguard"].map((brand) => (
                <span
                  key={brand}
                  className="px-5 py-2 rounded-full bg-background border border-border text-foreground font-semibold text-sm shadow-sm"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
