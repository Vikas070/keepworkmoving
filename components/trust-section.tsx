"use client"

import { Shield, Eye, Users } from "lucide-react"

export function TrustSection() {
  const trustPoints = [
    {
      icon: Shield,
      text: "No performance tracking",
    },
    {
      icon: Eye,
      text: "No surveillance features",
    },
    {
      icon: Users,
      text: "Built for teams, not managers",
    },
  ]

  return (
    <section className="bg-card px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Built for clarity, not control</h2>
        <div className="mt-6 space-y-4 text-muted-foreground">
          <p className="leading-relaxed">
            We believe work moves faster when everyone can see what's blocking progress—not when managers track every
            keystroke.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-surface-1 transition-all duration-300 hover:border-primary/30 hover:shadow-sm cursor-default"
            >
              <point.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                {point.text}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-muted-foreground leading-relaxed">
          Just a shared view of what needs to be answered so your team can get back to work.
        </p>
      </div>
    </section>
  )
}
