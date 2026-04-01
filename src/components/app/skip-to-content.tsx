import React from "react"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-[-100px] z-[100] rounded-base border-2 border-border bg-main px-4 py-2 font-heading text-main-foreground shadow-shadow transition-all focus:top-4 focus:outline-hidden"
    >
      Skip to content
    </a>
  )
}
