import { HeroSection } from "@/components/hero-section";
import Link from "next/link";
import { Users, Briefcase, FileCheck, GraduationCap, TrendingUp, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Recruitment & Staffing",
    description: "End-to-end hiring solutions for permanent and contract roles.",
    icon: Users,
  },
  {
    title: "HR Consultancy",
    description: "Strategic HR planning, policy development, and workforce management.",
    icon: Briefcase,
  },
  {
    title: "Payroll & Compliance",
    description: "Payroll processing, PF, ESI, TDS, and statutory compliance management.",
    icon: FileCheck,
  },
  {
    title: "Training & Development",
    description: "Skill development, leadership training, and employee engagement programs.",
    icon: GraduationCap,
  },
  {
    title: "Performance Management",
    description: "KPI frameworks, appraisal systems, and productivity improvement.",
    icon: TrendingUp,
  },
  {
    title: "Organizational Development",
    description: "Structure design, role mapping, and HR transformation.",
    icon: Network,
  },
];

const testimonials = [
  {
    quote: "Zenious HR Solutions helped us build a strong workforce with the right talent.",
    author: "Director, Tech Solutions",
  },
  {
    quote: "Professional, responsive, and reliable HR support that we can count on.",
    author: "HR Manager, Retail Group",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      {/* About Snapshot */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Why Choose Zenious?
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Zenious HR Solutions is a dynamic HR consultancy dedicated to delivering end-to-end people management solutions. We help organizations attract, manage, and retain top talent through customized HR strategies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-background p-6 rounded-lg shadow-sm border">
                <h3 className="font-semibold text-xl mb-2">Experienced Team</h3>
                <p className="text-muted-foreground">Seasoned HR professionals with deep industry knowledge.</p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm border">
                <h3 className="font-semibold text-xl mb-2">Tailored Solutions</h3>
                <p className="text-muted-foreground">Customized strategies that fit your specific business needs.</p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm border">
                <h3 className="font-semibold text-xl mb-2">Ethical Process</h3>
                <p className="text-muted-foreground">Transparent and compliant practices you can trust.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Our Core Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive HR solutions designed to streamline your operations and empower your workforce.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link key={index} href="/services" className="group block">
                <div className="relative overflow-hidden rounded-lg border bg-background p-6 hover:shadow-md transition-shadow h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y">
        <div className="container px-4 md:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-background p-8 rounded-xl shadow-sm border relative">
                <div className="text-4xl text-primary/20 absolute top-4 left-4">"</div>
                <blockquote className="relative z-10">
                  <p className="text-lg text-muted-foreground mb-6 italic">
                    {testimonial.quote}
                  </p>
                  <footer className="text-sm font-semibold text-primary">
                    — {testimonial.author}
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Ready to grow your team with confidence?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-10 text-lg">
            Let's discuss how we can help you achieve your business goals through strategic HR solutions.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-md bg-background px-8 text-sm font-medium text-primary shadow transition-colors hover:bg-background/90"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
