import { Check, Database, Layers, Server, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  includes: string[];
}

const services: Service[] = [
  {
    icon: Layers,
    title: "Full-Stack Web Development",
    description:
      "Complete web applications built end-to-end — frontend, backend, and database working together as one product.",
    includes: ["Next.js & React frontend", "Node.js & Express backend", "Admin panels & dashboards"],
  },
  {
    icon: Smartphone,
    title: "Responsive Website Development",
    description:
      "Clean, modern websites that look and work perfectly on mobile, tablet, and desktop — no broken layouts.",
    includes: ["Mobile-first layouts", "Tailwind CSS styling", "Fast, accessible pages"],
  },
  {
    icon: Server,
    title: "Backend & REST API Development",
    description:
      "Reliable server-side logic and well-structured APIs that your frontend — or anyone's app — can build on.",
    includes: ["REST API design", "Express.js servers", "Payments with Stripe"],
  },
  {
    icon: Database,
    title: "Database & Authentication",
    description:
      "Secure data and login systems — from user accounts and roles to protected routes and dashboards.",
    includes: ["MongoDB & PostgreSQL", "JWT & Better Auth login", "Role-based access control"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title={<span id="services-heading">What I can build for you</span>}
          description="From a single landing page to a complete web application — planned, built, and deployed end-to-end."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.08 * index} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
                <span
                  className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <service.icon className="size-6" />
                </span>

                <h3 className="mt-5 text-lg font-bold">{service.title}</h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
