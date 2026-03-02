import React from 'react'

export const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-main focus:text-main-foreground focus:border-2 focus:border-border focus:rounded-base focus:shadow-shadow focus:outline-hidden focus:ring-2 focus:ring-black focus:ring-offset-2 font-heading"
    >
      Skip to content
    </a>
  )
}
