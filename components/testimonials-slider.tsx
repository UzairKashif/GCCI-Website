"use client";

import { useState, useEffect, useCallback, useRef, useLayoutEffect, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const ease = [0.16, 1, 0.3, 1] as const;
const AUTO_SCROLL_INTERVAL = 4000;
const TRANSITION_DURATION = 600;
const CLONE_COUNT = 3;
const GAP_PX = 24;

type Location = {
  name: string;
  blurb: string;
  image: string;
};

const testimonials: Location[] = [
  {
    name: "London, UK",
    blurb:
      "HQ for upper management and finance. Partners with US, UK and EU registered companies for international initiatives.",
    image: "/areas/london.png",
  },
  {
    name: "Washington, D.C., USA",
    blurb:
      "Collaborates with the UN to conceive and implement development projects in Africa. Manages partnerships with US suppliers, the DoD, DoS and financial institutions.",
    image: "/areas/washington.png",
  },
  {
    name: "North Africa Branch",
    blurb:
      "Serves Egypt, Libya and Morocco. Handles procurement and supply on nationwide initiatives.",
    image: "/areas/north-africa.png",
  },
  {
    name: "Gulf Branch",
    blurb:
      "Regional hub in Doha, Qatar. Serves the UAE, KSA, Qatar and Kuwait.",
    image: "/areas/gulf.png",
  },
];

function useVisibleCount() {
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return visibleCount;
}

export function TestimonialsSlider(): ReactNode {
  const visibleCount = useVisibleCount();
  const itemCount = testimonials.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const extendedTestimonials = [
    ...testimonials.slice(-CLONE_COUNT),
    ...testimonials,
    ...testimonials.slice(0, CLONE_COUNT),
  ];

  const [currentIndex, setCurrentIndex] = useState(CLONE_COUNT);
  const [isPaused, setIsPaused] = useState(false);
  const [enableTransition, setEnableTransition] = useState(true);
  const isResettingRef = useRef(false);
  const autoPlayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const prevVisibleCountRef = useRef(visibleCount);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useLayoutEffect(() => {
    if (prevVisibleCountRef.current !== visibleCount) {
      prevVisibleCountRef.current = visibleCount;
      queueMicrotask(() => {
        setEnableTransition(false);
        setCurrentIndex(CLONE_COUNT);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setEnableTransition(true));
        });
      });
    }
  }, [visibleCount]);

  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimeoutRef.current) clearInterval(autoPlayTimeoutRef.current);
    if (!isPaused) {
      autoPlayTimeoutRef.current = setInterval(() => {
        if (!isResettingRef.current) {
          setEnableTransition(true);
          setCurrentIndex((prev) => prev + 1);
        }
      }, AUTO_SCROLL_INTERVAL);
    }
  }, [isPaused]);

  const goToNext = useCallback(() => {
    if (isResettingRef.current) return;
    setEnableTransition(true);
    setCurrentIndex((prev) => prev + 1);
    resetAutoPlay();
  }, [resetAutoPlay]);

  const goToPrev = useCallback(() => {
    if (isResettingRef.current) return;
    setEnableTransition(true);
    setCurrentIndex((prev) => prev - 1);
    resetAutoPlay();
  }, [resetAutoPlay]);

  useEffect(() => {
    const minIndex = CLONE_COUNT;
    const maxIndex = CLONE_COUNT + itemCount - 1;

    if (currentIndex > maxIndex || currentIndex < minIndex) {
      isResettingRef.current = true;
      setTimeout(() => {
        setEnableTransition(false);
        setCurrentIndex(currentIndex > maxIndex ? minIndex : maxIndex);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            isResettingRef.current = false;
          });
        });
      }, TRANSITION_DURATION);
    }
  }, [currentIndex, itemCount]);

  useEffect(() => {
    if (isPaused) {
      if (autoPlayTimeoutRef.current) {
        clearInterval(autoPlayTimeoutRef.current);
        autoPlayTimeoutRef.current = null;
      }
      return;
    }

    autoPlayTimeoutRef.current = setInterval(() => {
      if (!isResettingRef.current) {
        setEnableTransition(true);
        setCurrentIndex((prev) => prev + 1);
      }
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      if (autoPlayTimeoutRef.current) clearInterval(autoPlayTimeoutRef.current);
    };
  }, [isPaused]);

  const totalGapPx = GAP_PX * (visibleCount - 1);
  const cardWidthPx = containerWidth > 0 ? (containerWidth - totalGapPx) / visibleCount : 0;
  const cardWidth = cardWidthPx > 0 ? `${cardWidthPx}px` : `calc((100% - ${totalGapPx}px) / ${visibleCount})`;

  const offsetPx = containerWidth > 0
    ? (containerWidth / 2) - (cardWidthPx / 2) - (currentIndex * (cardWidthPx + GAP_PX))
    : 0;
  const transform = containerWidth > 0 ? `translateX(${offsetPx}px)` : "translateX(0)";

  const maskStyle = visibleCount === 1
    ? { maskImage: "none", WebkitMaskImage: "none" }
    : {
        maskImage: "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
      };

  return (
    <section
      id="areas"
      className="relative w-full bg-background py-24 sm:py-32 overflow-hidden scroll-mt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative mx-auto max-w-270 px-6 sm:px-8">
        <div className="px-4 sm:px-8 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="text-3xl sm:text-4xl lg:text-5xl font-medium font-serif leading-tight text-foreground text-center mb-16"
          >
            Our Areas of Operation
          </motion.h2>

          <div className="relative">
            <div ref={containerRef} className="overflow-hidden" style={maskStyle}>
              <div
                className="flex gap-6"
                style={{
                  transform,
                  transition: enableTransition ? `transform ${TRANSITION_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)` : "none",
                  willChange: "transform",
                }}
              >
                {extendedTestimonials.map((testimonial, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <div
                      key={`${testimonial.name}-${index}`}
                      className="shrink-0 transition-all duration-500"
                      style={{
                        width: cardWidth,
                        opacity: isActive ? 1 : 0.7,
                      }}
                    >
                      <div className="group">
                        <div className="relative aspect-4/5 overflow-hidden rounded-sm mb-4 bg-muted border border-border">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-foreground">{testimonial.name}</h3>
                            <p className="text-sm text-foreground/60 mt-1 leading-relaxed">
                              {testimonial.blurb}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease }}
            className="flex items-center justify-center gap-2 mt-12"
          >
            <button
              type="button"
              onClick={goToPrev}
              className="w-12 h-12 flex items-center justify-center bg-foreground rounded-full hover:opacity-80 transition-opacity cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-background" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="w-12 h-12 flex items-center justify-center bg-foreground rounded-full hover:opacity-80 transition-opacity cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-background" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
