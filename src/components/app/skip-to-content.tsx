import React from "react"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed left-4 top-4 z-[100] rounded-base border-2 border-border bg-main px-4 py-2 font-heading shadow-shadow outline-none"
    >
      Skip to content
    </a>
  )
}
