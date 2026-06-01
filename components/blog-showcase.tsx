"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

type Service = {
  title: string;
  excerpt: string;
  category: string;
  image: string;
  href: string;
};

const services: Service[] = [
  {
    title: "Engineering",
    category: "Design & Management",
    excerpt:
      "Design and engineering management, affiliated with specialist consortiums of brand name engineering companies, merging global expertise with local knowledge.",
    image: "/services/engineering.png",
    href: "/contact",
  },
  {
    title: "Procurement & Trading",
    category: "Supply Chain",
    excerpt:
      "Our core strength in procurement and construction materials trading. We trade steel, cement, marble, electric cables, piping and green energy technology transfers, with tailor-made supply chain solutions for mega infrastructure projects.",
    image: "/services/procurement.png",
    href: "/contact",
  },
  {
    title: "Construction Management",
    category: "Delivery",
    excerpt:
      "Dedicated teams experienced in difficult environments, applying UK expertise to MENA developments across contracting, MEP, finishing works, feasibility studies, programme management, construction supervision and quality control.",
    image: "/services/construction.png",
    href: "/contact",
  },
  {
    title: "Development & Finance",
    category: "Investment",
    excerpt:
      "Delivered through our subsidiary, Global Capital Investment Holding. We provide finance for EPC, BOT and BOOT contract types, and act as a developer on behalf of investors and government plans.",
    image: "/services/finance.png",
    href: "/contact",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }): ReactNode {
  return (
    <motion.a
      href={service.href}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index, ease }}
      className="group block"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-md mb-4 bg-muted border border-border">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {service.category}
        </span>
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {service.excerpt}
      </p>
    </motion.a>
  );
}

export function BlogShowcase(): ReactNode {
  return (
    <section id="services" className="relative w-full bg-background py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium font-serif leading-tight text-foreground">
              Our Services
            </h2>
           
          </motion.div>
          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity shrink-0"
          >
            Discuss your project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
