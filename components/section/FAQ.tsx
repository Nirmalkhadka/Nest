"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Frequently Asked Questions{" "}
          <span className="text-[#4285f4]">(FAQs)</span>
        </h2>

        <div className="mx-auto max-w-3xl divide-y divide-gray-200">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="group"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-gray-900">{item.question}</span>
                <svg
                  className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="pb-5 text-gray-600">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
