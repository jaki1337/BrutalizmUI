import React from "react"

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="absolute left-4 top-4 z-[100] -translate-y-24 rounded-base border-2 border-border bg-main px-4 py-2 font-heading text-main-foreground shadow-shadow transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}
