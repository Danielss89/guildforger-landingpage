"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { faqs } from "@/data/faqs";

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b">
      <button
        className="flex w-full items-center justify-between py-6 text-left"
        onClick={onClick}
      >
        <span className="text-base font-semibold">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        )}
      >
        <p className="text-muted-foreground">{answer}</p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-primary">FAQ</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            Have a question? We&apos;ve got answers. If you can&apos;t find what you&apos;re
            looking for, feel free to{" "}
            <a href="/contact" className="text-primary underline underline-offset-2">
              contact us
            </a>
            .
          </p>
        </div>

        {/* FAQ list */}
        <div className="mx-auto mt-16 max-w-3xl">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
