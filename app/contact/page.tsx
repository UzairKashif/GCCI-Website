import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description:
    "Get in touch with GCC International. Make an enquiry about engineering, procurement and construction projects across the Middle East and Africa.",
  path: "/contact",
});

export default function ContactPage(): ReactNode {
  return (
    <>
      <main id="main-content" className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
