import React from 'react'

const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-main focus:text-main-foreground focus:px-4 focus:py-2 focus:border-2 focus:border-border focus:shadow-shadow focus:rounded-base focus:font-heading focus:outline-hidden"
    >
      Skip to content
    </a>
  )
}

export default SkipToContent
