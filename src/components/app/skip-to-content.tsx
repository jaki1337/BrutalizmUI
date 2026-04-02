import React from 'react'

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="bg-main text-main-foreground font-heading rounded-base border-2 border-border shadow-shadow fixed left-4 top-4 z-[100] -translate-y-20 px-4 py-2 transition-transform focus:translate-y-0 focus:outline-hidden"
    >
      Skip to content
    </a>
  )
}
