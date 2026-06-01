"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, ChevronDown, MapPin, Phone, Linkedin } from "lucide-react";


export function ContactSection(): ReactNode {
  return (
    <section className="w-full min-h-screen flex items-start pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-8 lg:pt-4"
          >
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight tracking-tight">
              Let&apos;s rebuild
              <br />
              the MENA region
            </h1>

            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-foreground">
                
              </h2>
              
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-foreground">
                Reach us directly
              </h2>
              <div className="flex flex-col gap-3 text-sm text-foreground/70">
                <span className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-foreground/60" />
                  27th Floor, Millbank Tower, 21-24 Millbank, London, England, SW1P 4QP
                </span>
                <a
                  href="tel:+442074999982"
                  className="flex items-center gap-3 hover:text-foreground transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-foreground/60" />
                  +44 (0)207 499 9982
                </a>
                <a
                  href="https://www.linkedin.com/in/global-consolidated-contractors-international-ltd-b5467024a/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4 shrink-0 text-foreground/60" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            onSubmit={(event) => event.preventDefault()}
            className="rounded-2xl p-6 sm:p-8 flex flex-col gap-4 bg-neutral-950 dark:bg-neutral-900 border border-neutral-800"
          >
            <h2 className="text-lg sm:text-xl font-semibold text-white mb-2">
              Make an enquiry
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="First name*"
                className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
              />
              <input
                type="text"
                placeholder="Last name*"
                className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
              />
            </div>
            <input
              type="email"
              placeholder="Email*"
              className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
            />
            <div className="grid grid-cols-2 sm:grid-cols-[2fr_1fr] gap-3">
              <div className="relative">
                <select className="w-full appearance-none px-4 py-3 pr-10 rounded-full bg-transparent border border-neutral-700 text-sm text-neutral-400 focus:outline-none focus:border-neutral-400 cursor-pointer">
                  <option>Country*</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>Qatar</option>
                  <option>United Arab Emirates</option>
                  <option>Saudi Arabia</option>
                  <option>Kuwait</option>
                  <option>Egypt</option>
                  <option>Libya</option>
                  <option>Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
              </div>
              <input
                type="text"
                placeholder="Phone"
                className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Organisation*"
                className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
              />
              <input
                type="text"
                placeholder="Job title"
                className="px-4 py-3 rounded-full bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400"
              />
            </div>
            <div className="relative">
              <select className="w-full appearance-none px-4 py-3 pr-10 rounded-full bg-transparent border border-neutral-700 text-sm text-neutral-400 focus:outline-none focus:border-neutral-400 cursor-pointer">
                <option>Sector of interest*</option>
                <option>Infrastructure &amp; Buildings</option>
                <option>Energy</option>
                <option>Defence &amp; Security</option>
                <option>Other</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
            </div>
            <textarea
              rows={4}
              placeholder="Tell us about your project*"
              className="px-4 py-3 rounded-2xl bg-transparent border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 resize-none"
            />
            <p className="text-[11px] text-neutral-500 leading-relaxed">
              We only use this information to respond to your enquiry. You can ask us to remove your details at any time.
            </p>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full mt-2 px-6 py-3.5 rounded-full bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Send enquiry
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
