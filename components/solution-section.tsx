"use client"

import { useState } from "react"

export function SolutionSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  const steps = [
    {
      number: "1",
      title: "Log a blocking question",
      description: "Capture the question that's holding up work.",
    },
    {
      number: "2",
      title: "Assign an owner",
      description: "Make it clear who's responsible for the answer.",
    },
    {
      number: "3",
      title: "Automatic reminders",
      description: "No more manual follow-ups or forgotten threads.",
    },
    {
      number: "4",
      title: "Stays visible until resolved",
      description: "The blocker doesn't disappear until it's actually done.",
    },
  ]

  return (
    <section className="bg-surface-1 px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">How it works</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          A simple workflow that keeps blockers visible and owned.
        </p>
        <div className="mt-10 relative">
          <div className="absolute left-4 top-4 bottom-4 w-px bg-primary/10 hidden md:block" />
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex gap-6 p-4 -mx-4 rounded-xl transition-all duration-300 cursor-default ${
                  activeStep === index ? "bg-card shadow-sm" : "hover:bg-card/50"
                }`}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-all duration-300 ${
                    activeStep === index
                      ? "bg-primary text-primary-foreground scale-110"
                      : "bg-card text-foreground border border-border"
                  }`}
                >
                  {step.number}
                </div>
                <div className="pt-0.5">
                  <h3 className="font-medium text-foreground">{step.title}</h3>
                  <p
                    className={`mt-1 leading-relaxed transition-colors duration-300 ${
                      activeStep === index ? "text-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
