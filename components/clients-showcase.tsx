"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

type Client = { src: string; name: string };

const clients: Client[] = [
  { src: "/clients/un.png", name: "United Nations" },
  { src: "/clients/dod.svg", name: "US Department of Defence" },
  { src: "/clients/dos.png", name: "U.S. Department of State" },
  { src: "/clients/unops.png", name: "United Nations Office for Project Services" },
  { src: "/clients/undp.webp", name: "United Nations Development Programme" },
  { src: "/clients/unwomen.png", name: "UN Women" },
  { src: "/clients/usaid.png", name: "USAID" },
  { src: "/clients/nato.png", name: "North Atlantic Treaty Organization" },
  { src: "/clients/worldbank.webp", name: "The World Bank" },
  { src: "/clients/libya.png", name: "Government of Libya" },
  { src: "/clients/qatar.png", name: "Government of Qatar" },
  { src: "/clients/ksa.png", name: "Kingdom of Saudi Arabia" },
  { src: "/clients/kuwait.svg", name: "Government of Kuwait" },
  { src: "/clients/uae.png", name: "United Arab Emirates" },
  { src: "/clients/bp.png", name: "BP" },
  { src: "/clients/chevron.png", name: "Chevron" },
  { src: "/clients/exxon.png", name: "Exxon Mobil" },
  { src: "/clients/bechtel.svg", name: "Bechtel" },
];

export function ClientsShowcase(): ReactNode {
  return (
    <section className="relative w-full bg-background pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-4xl sm:text-5xl lg:text-6xl font-medium font-serif leading-tight text-foreground"
          >
            Our Clients
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
            className="mt-5 text-foreground/70 leading-relaxed"
          >
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.05, ease }}
              className="flex flex-col items-center text-center gap-5 rounded-lg border border-border bg-muted/40 p-8 transition-colors hover:border-foreground/20"
            >
              <div className="flex h-28 w-full items-center justify-center rounded-md bg-white px-8">
                <Image
                  src={client.src}
                  alt={client.name}
                  width={240}
                  height={96}
                  className="max-h-20 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-medium text-foreground/80">
                {client.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
