"use client"

import { useEffect, useRef, useState } from "react"

export function ProblemSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  const problems = [
    "Questions get asked in Slack, email, or meetings—then buried in the noise",
    "No one is clearly responsible for answering",
    "Work waits while people wonder if they should follow up",
    "The same blockers resurface because they were never truly resolved",
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          problems.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index])
            }, index * 150)
          })
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-surface-1 px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">The problem</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Important questions disappear into async communication. Nobody owns them. Work stalls. This isn't anyone's
          fault—it's how most tools work.
        </p>
        <ul className="mt-8 space-y-4">
          {problems.map((problem, index) => (
            <li
              key={index}
              className={`flex items-start gap-3 text-foreground/90 transition-all duration-500 ${
                visibleItems.includes(index) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
              <span className="hover:text-foreground transition-colors cursor-default leading-relaxed">{problem}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
