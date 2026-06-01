"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  company: {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Areas of Operation", href: "/#areas" },
      { label: "Services", href: "/#services" },
      { label: "Clients", href: "/clients" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  sectors: {
    title: "Sectors",
    links: [
      { label: "Infrastructure & Buildings", href: "/#sectors" },
      { label: "Energy", href: "/#sectors" },
      { label: "Defence & Security", href: "/#sectors" },
    ],
  },
  policies: {
    title: "Policies",
    links: [
      { label: "Environmental Sustainability", href: "#" },
      { label: "Equality, Diversity & Inclusion", href: "#" },
      { label: "Health & Safety", href: "#" },
    ],
  },
};

export function Footer(): ReactNode {
  return (
    <footer className="relative w-full bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-8 pointer-events-none">
        <div className="relative w-full max-w-270 h-full">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-foreground/10" />
          <div className="absolute right-0 top-0 bottom-0 w-px bg-foreground/10" />
          <div className="absolute left-0 top-full w-px bg-foreground/10 h-screen" />
          <div className="absolute right-0 top-full w-px bg-foreground/10 h-screen" />
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 sm:px-8 pt-16">
        <div className="relative w-full max-w-270">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-foreground/10" />
          <div className="absolute bottom-0 right-full h-px bg-foreground/10 w-screen" />
          <div className="absolute bottom-0 left-full h-px bg-foreground/10 w-screen" />
          <div className="absolute -left-0.75 -bottom-0.75 w-1.5 h-1.5 bg-foreground" />
          <div className="absolute -right-0.75 -bottom-0.75 w-1.5 h-1.5 bg-foreground" />
          <div className="relative w-full px-8 sm:px-12 py-12">
            <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
              <div className="lg:max-w-xs">
                <Link href="/" className="flex items-center gap-2">
                  <Image
                    src="/gcc-logo-white.png"
                    alt="Global Consolidated Contractors International"
                    width={631}
                    height={237}
                    className="h-8 w-auto invert dark:invert-0"
                  />
                </Link>
                <p className="mt-4 text-sm text-foreground/50 max-w-xs">
                  Global Consolidated Contractors International Ltd, 27th Floor, Millbank Tower, 21-24 Millbank, London, England, SW1P 4QP
                </p>
                <p className="mt-3 text-sm text-foreground/50">
                  +44 (0)207 499 9982
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-16">
                {Object.values(footerLinks).map((section) => (
                  <div key={section.title}>
                    <h3 className="text-xs font-medium uppercase tracking-wider text-foreground/40 mb-5">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 sm:px-8 pb-12">
        <div className="relative w-full max-w-270">
          <div className="pt-8 px-8 sm:px-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-sm text-foreground/50">
                © {new Date().getFullYear()} Global Consolidated Contractors International Ltd.
              </p>
              <a
                href="https://www.linkedin.com/in/global-consolidated-contractors-international-ltd-b5467024a/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
