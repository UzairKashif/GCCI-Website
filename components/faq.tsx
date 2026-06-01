"use client";

import { useState, type ReactNode } from "react";
import { Plus, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "Our History",
    answer:
      "Founded in 2003 in London, UK, we specialise in construction and procurement for exclusive and strategic clients. With deep experience in the MENA region and an understanding of local culture and challenges, we operate branches in the Gulf, North Africa and Delaware, USA. As a registered UN, DoD and DoS supplier, we invest in advanced infrastructure and technology transfers in conflict zones across the humanitarian, defence and energy domains, drawing on more than 20 years of EPC experience.",
  },
  {
    question: "20 Years of Reconstructing the Middle East & North Africa",
    answer:
      "Since 2003 we have delivered major projects throughout the MENA region, focusing on education, healthcare, infrastructure and energy. Our services span construction management, procurement, project management, consulting and security, and our work is guided by global political and environmental trends.",
  },
  {
    question: "Our Vision for a Powerful MENA Region",
    answer:
      "We are working towards futuristic MENA cities, highly developed economies and rapid industrialisation. We have mobilised a workforce for reconstruction projects throughout the region, partnering with the UN, NATO, the EU, the DoD and the DoS, and combining US, UK and European industry expertise with the MENA workforce.",
  },
  {
    question: "Future Outlook",
    answer:
      "We see a new era of investment opportunities in conflict zones and disaster-affected areas. Through public and private sector joint ventures, we rebuild communities, expanding throughout MENA, optimising the supply chain and bridging the gaps between East and West.",
  },
  {
    question: "Our Values",
    answer:
      "We believe in developing networks: investing in human resources and the power of connecting the right people through a network of global thinkers, seasoned developers and local manpower. We are committed to sustaining humanity, aligned with the UN goals for global prosperity and human sustainability in 2030, with a focus on industrial innovation, safe infrastructure and responsible consumption.",
  },
];

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}): ReactNode {
  const answerId = `faq-answer-${index}`;
  const questionId = `faq-question-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease }}
      className="border-b border-foreground/10"
    >
      <button
        type="button"
        id={questionId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
      >
        <span className="text-base sm:text-lg font-medium text-foreground pr-8">
          {item.question}
        </span>
        <div className="shrink-0 w-6 h-6 flex items-center justify-center">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2, ease }}
          >
            <Plus className="w-5 h-5 text-foreground/60 group-hover:text-foreground transition-colors" aria-hidden="true" />
          </motion.div>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-foreground/60 leading-relaxed max-w-2xl">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ(): ReactNode {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="about" className="relative w-full bg-background py-24 sm:py-32 overflow-hidden scroll-mt-20">
      <div className="relative mx-auto max-w-7xl px-0 xl:px-12">
        <div className="px-8 sm:px-12">
          <div className="max-w-2xl mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="text-3xl sm:text-4xl lg:text-5xl font-medium font-serif leading-tight text-foreground"
            >
              About GCC International
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
              className="mt-4 text-foreground/60"
            >
              Two decades reconstructing the Middle East and North Africa.
            </motion.p>
          </div>

          <div className="border-t border-foreground/10">
            {faqs.map((faq, index) => (
              <FAQAccordionItem
                key={faq.question}
                item={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                index={index}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <p className="text-foreground/60">Want to know more about our work?</p>
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 text-foreground font-medium hover:opacity-70 transition-opacity"
            >
              Get in touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
