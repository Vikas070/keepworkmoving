"use client"

import { useState } from "react"
import { Check, X } from "lucide-react"

export function AudienceSection() {
  const [activeTab, setActiveTab] = useState<"for" | "not">("for")

  const forItems = [
    "Teams that work asynchronously across time zones",
    "Cross-functional projects with many dependencies",
    "Operations where blockers cost real time and money",
  ]

  const notForItems = [
    "Not a chat app—we don't add more messages",
    "Not task management—we track blockers, not to-dos",
    "Not employee monitoring—we don't track productivity",
  ]

  return (
    <section className="bg-card px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <div className="md:hidden mb-8">
          <div className="flex gap-1 p-1 bg-surface-2 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab("for")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === "for"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Who it's for
            </button>
            <button
              onClick={() => setActiveTab("not")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === "not"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              What it isn't
            </button>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className={`md:block ${activeTab === "for" ? "block" : "hidden"}`}>
            <h2 className="hidden md:block text-2xl font-semibold tracking-tight text-foreground">Who this is for</h2>
            <ul className="mt-0 md:mt-6 space-y-3">
              {forItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-foreground/90 p-3 rounded-lg transition-colors hover:bg-surface-1 cursor-default"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`md:block ${activeTab === "not" ? "block" : "hidden"}`}>
            <h2 className="hidden md:block text-2xl font-semibold tracking-tight text-foreground">What this isn't</h2>
            <ul className="mt-0 md:mt-6 space-y-3">
              {notForItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-muted-foreground p-3 rounded-lg transition-colors hover:bg-surface-1 cursor-default"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <X className="h-3 w-3" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
