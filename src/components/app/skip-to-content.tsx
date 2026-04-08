import React from "react"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:h-auto focus:w-auto focus:rounded-base focus:border-2 focus:border-border focus:bg-main focus:p-4 focus:font-heading focus:text-main-foreground focus:shadow-shadow outline-hidden"
    >
      Skip to content
    </a>
  )
}
