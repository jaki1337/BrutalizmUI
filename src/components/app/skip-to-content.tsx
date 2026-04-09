import React from "react"

const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-[100] focus:px-4 focus:py-2 focus:bg-main focus:text-main-foreground focus:border-2 focus:border-border focus:rounded-base focus:shadow-shadow focus:font-heading focus:outline-none focus:w-auto focus:h-auto"
    >
      Skip to content
    </a>
  )
}

export default SkipToContent
