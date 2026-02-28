import React from "react"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-50 focus:bg-main focus:text-main-foreground focus:p-4 focus:rounded-base focus:border-2 focus:border-border transition-all"
    >
      Skip to content
    </a>
  )
}
