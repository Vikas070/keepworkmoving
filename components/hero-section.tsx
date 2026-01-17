"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="relative px-6 py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground mb-8 transition-all hover:border-primary/30 hover:shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" style={{backgroundColor: "green"}} />
          </span>
          Now accepting early access requests
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
          Keep Work Moving
        </h1>
        <p className="mt-6 text-xl text-foreground/90 text-balance">
          Stop work from stalling when important questions go unanswered.
        </p>
        <p className="mt-4 text-muted-foreground text-balance">
          A lightweight tool for teams that lose time to async blockers.
        </p>
        <div className="mt-10">
          <Button
            size="lg"
            className="group px-8 transition-all duration-300 hover:shadow-md"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Request early access
            <ArrowRight
              className={`ml-2 h-4 w-4 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
            />
          </Button>
        </div>
      </div>
    </section>
  )
}
