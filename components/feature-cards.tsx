"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

type FeatureCard = {
  title: string;
  description: string;
  href: string;
  image: string;
};

const features: FeatureCard[] = [
  {
    title: "Infrastructure & Buildings",
    description:
      "Proven expertise and track record in transportation, sewage and sanitation, telecommunications and utility networks. Turnkey mega construction projects delivered via tailor-made consortiums.",
    href: "#sectors",
    image: "/sectors/infrastructure.png",
  },
  {
    title: "Energy",
    description:
      "A commitment to sustainable energy, with end-to-end expertise across upstream, midstream and downstream procurement, and the infrastructure to convert energy resources into consumable fuels.",
    href: "#sectors",
    image: "/sectors/energy.png",
  },
  {
    title: "Defence & Security",
    description:
      "Operating via the US System for Award Management as subcontractors for the DoD. Procurement and construction of airports, runways, military camps and bunkers, specialising in the MENA zone.",
    href: "#sectors",
    image: "/sectors/defence.png",
  },
];

function FeatureCard({ card, index }: { card: FeatureCard; index: number }): ReactNode {
  return (
    <motion.a
      href={card.href}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease }}
      className="group flex flex-col bg-muted/50 border border-border rounded-sm overflow-hidden hover:border-foreground/20 hover:shadow-lg transition-[border-color,box-shadow]"
    >
      <div className="relative h-56 sm:h-64 bg-muted overflow-hidden">
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col p-6">
        <h3 className="text-lg font-medium font-serif text-foreground">{card.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {card.description}
        </p>
        <div className="flex items-center gap-1 mt-4 text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
          Learn more
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </motion.a>
  );
}

export function FeatureCards(): ReactNode {
  return (
    <section id="sectors" className="relative w-full bg-background py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="text-3xl sm:text-4xl md:text-5xl font-medium font-serif text-foreground"
          >
            Three sectors,
            <br />
            <span className="italic">one turnkey partner</span>
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((card, index) => (
            <FeatureCard key={card.title} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
