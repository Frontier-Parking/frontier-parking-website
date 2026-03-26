"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { FAQ_ITEMS } from "@/lib/constants";

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border/60 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full text-left py-6 flex items-center justify-between gap-4 group"
      >
        <span
          className={`text-[15px] font-medium transition-colors ${
            isOpen ? "text-green-800" : "text-charcoal group-hover:text-green-800"
          }`}
        >
          {question}
        </span>
        <svg
          className={`w-4 h-4 shrink-0 transition-transform duration-300 text-gray-400 ${
            isOpen ? "rotate-45" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-500 leading-relaxed text-[15px] pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({
  items,
  limit,
}: {
  items?: typeof FAQ_ITEMS;
  limit?: number;
}) {
  const faqItems = items || FAQ_ITEMS;
  const displayItems = limit ? faqItems.slice(0, limit) : faqItems;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <Container size="narrow">
        <FadeIn>
          <div className="bg-white rounded-2xl border border-border/60 p-8 md:p-10">
            {displayItems.map((item, i) => (
              <FAQItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
