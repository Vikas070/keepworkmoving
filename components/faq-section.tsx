"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Is this a replacement for Slack?",
      answer:
        "No. Keep Work Moving isn't a communication tool—it's a visibility layer for blockers. You'll still use Slack, email, or whatever works for your team. We just make sure blocking questions don't get lost.",
    },
    {
      question: "Will everyone see my questions?",
      answer:
        "Visibility is controlled. You decide who sees each blocker—whether that's your immediate team, a specific project group, or a wider audience.",
    },
    {
      question: "When is it available?",
      answer: "We're in early access now. Request access above and we'll reach out to understand your team's needs.",
    },
  ]

  return (
    <section className="bg-card px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-xl overflow-hidden bg-surface-1 transition-all hover:border-primary/20 hover:shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-surface-2/50"
              >
                <h3 className="font-medium text-foreground pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
