"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

export function CTASection() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="bg-surface-2 px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Join the early access</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We're working with a small number of teams to refine the experience. If this sounds like a problem you face,
          we'd love to hear from you.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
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
          <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-foreground hover:bg-surface-1">
            Learn more
          </Button>
        </div>
      </div>
    </section>
  )
}
