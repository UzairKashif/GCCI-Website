"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;

// To show a logo instead of the name, drop the file in /public/credentials/
// and set e.g. logo: "/credentials/iso-9001.png"
type Credential = { name: string; logo?: string };

const credentials: Credential[] = [
  { name: "ISO 9001" },
  { name: "ISO 14001" },
  { name: "OHSAS 18001" },
  { name: "TRACE International" },
  { name: "UN Registered Vendor" },
  { name: "US SAM / DoD Registered" },
];

export function FeatureHighlight(): ReactNode {
  return (
    <section className="relative w-full bg-muted border-y border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="text-2xl sm:text-3xl lg:text-4xl font-medium font-serif leading-tight text-foreground"
            >
              A turnkey contractor built on credentials
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
              className="mt-4 text-foreground/70 leading-relaxed max-w-lg"
            >
              Founded in the UK in 2003, we are a turnkey contractor for construction, reconstruction and modernisation, working alongside governments, defence funds and intergovernmental organisations.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          >
            {credentials.map((credential) => (
              <div
                key={credential.name}
                className="flex items-center justify-center text-center rounded-sm border border-border bg-background px-3 py-5 min-h-20"
              >
                {credential.logo ? (
                  <Image
                    src={credential.logo}
                    alt={credential.name}
                    width={120}
                    height={48}
                    className="max-h-10 w-auto object-contain"
                  />
                ) : (
                  <span className="text-sm font-medium text-foreground/80">
                    {credential.name}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
