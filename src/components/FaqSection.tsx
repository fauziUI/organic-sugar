"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is your MOQ?",
    answer:
      "MOQ depends on product type and packaging requirements.",
  },
  {
    question: "Do you support private label/OEM?",
    answer:
      "Yes, we support OEM and private label packaging.",
  },
  {
    question: "What countries do you export to?",
    answer:
      "We are ready to support buyers worldwide.",
  },
  {
    question: "Can I request samples?",
    answer:
      "Yes, samples are available for serious buyers.",
  },
  {
    question: "What payment terms do you accept?",
    answer:
      "We support international payment terms depending on order agreement.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] =
    useState<number | null>(0);

  return (
    <section 
      id="faq"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            FAQ
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen =
              openIndex === index;

            return (
              <div
                key={index}
                className="rounded-[24px] border border-slate-200"
              >
                <button
                  className="flex w-full items-center justify-between p-6 text-left"
                  onClick={() =>
                    setOpenIndex(
                      isOpen ? null : index
                    )
                  }
                >
                  <span className="text-lg font-semibold">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`transition ${
                      isOpen
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}