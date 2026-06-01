import { ClientsShowcase } from "@/components/clients-showcase";
import { Footer } from "@/components/footer";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Our Clients",
  description:
    "GCC International works alongside governments, defence funds and intergovernmental organisations including the UN, NATO, the US DoD and DoS, the World Bank and leading energy companies.",
  path: "/clients",
});

export default function ClientsPage(): ReactNode {
  return (
    <>
      <main id="main-content" className="flex-1">
        <ClientsShowcase />
      </main>
      <Footer />
    </>
  );
}
