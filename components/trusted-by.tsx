"use client";

import { type ReactNode } from "react";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

type Client = { src: string; alt: string };

const clients: Client[] = [
  { src: "/clients/un.png", alt: "United Nations" },
  { src: "/clients/dod.svg", alt: "US Department of Defence" },
  { src: "/clients/dos.png", alt: "U.S. Department of State" },
  { src: "/clients/unops.png", alt: "UNOPS" },
  { src: "/clients/undp.webp", alt: "UNDP" },
  { src: "/clients/unwomen.png", alt: "UN Women" },
  { src: "/clients/usaid.png", alt: "USAID" },
  { src: "/clients/nato.png", alt: "NATO" },
  { src: "/clients/worldbank.webp", alt: "The World Bank" },
  { src: "/clients/libya.png", alt: "Government of Libya" },
  { src: "/clients/qatar.png", alt: "Government of Qatar" },
  { src: "/clients/ksa.png", alt: "Kingdom of Saudi Arabia" },
  { src: "/clients/kuwait.svg", alt: "Government of Kuwait" },
  { src: "/clients/uae.png", alt: "United Arab Emirates" },
  { src: "/clients/bp.png", alt: "BP" },
  { src: "/clients/chevron.png", alt: "Chevron" },
  { src: "/clients/exxon.png", alt: "Exxon Mobil" },
  // { src: "/clients/bechtel.svg", alt: "Bechtel" },
];

function LogoCard({ client }: { client: Client }): ReactNode {
  return (
    <div className="mr-8 flex h-24 w-48 shrink-0 items-center justify-center rounded-lg bg-white px-7 shadow-sm">
      <Image
        src={client.src}
        alt={client.alt}
        width={176}
        height={64}
        className="max-h-16 w-auto object-contain"
      />
    </div>
  );
}

export function TrustedBy(): ReactNode {
  return (
    <section className="relative w-full bg-background py-16 sm:py-20">
      <div className="flex flex-col items-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="flex items-center justify-center gap-0.5 mb-4"
        >
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-3.5 h-3.5 fill-accent text-accent"
              aria-hidden="true"
            />
          ))}
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="text-lg sm:text-xl font-serif italic text-foreground/80 mb-10 text-center"
        >
          Trusted by governments and international organisations
        </motion.p>
      </div>

      <div className="flex justify-center px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="gcc-marquee group relative max-w-6xl w-full overflow-hidden"
        >
          <div className="gcc-marquee-track flex w-max">
            {clients.map((client, i) => (
              <LogoCard key={`a-${i}`} client={client} />
            ))}
            {clients.map((client, i) => (
              <LogoCard key={`b-${i}`} client={client} />
            ))}
          </div>

          <style>{`
          .gcc-marquee {
            -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          }
          .gcc-marquee-track {
            animation: gcc-scroll 60s linear infinite;
          }
          .gcc-marquee:hover .gcc-marquee-track {
            animation-play-state: paused;
          }
          @keyframes gcc-scroll {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(-50%, 0, 0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .gcc-marquee-track { animation: none; }
          }
        `}</style>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2, ease }}
        className="mt-10 flex justify-center px-6"
      >
        <a
          href="/clients"
          className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
        >
          View all clients
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>
    </section>
  );
}
