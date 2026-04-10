import React from "react"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-main focus:text-main-foreground focus:border-2 focus:border-border focus:rounded-base focus:font-heading focus:shadow-shadow focus:w-auto outline-hidden"
    >
      Skip to content
    </a>
  )
}
