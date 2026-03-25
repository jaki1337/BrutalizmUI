import React from 'react'

const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="bg-main text-main-foreground border-2 border-border shadow-shadow fixed left-4 top-[-100px] z-[100] px-4 py-2 transition-all focus:top-4 focus:outline-hidden"
    >
      Skip to content
    </a>
  )
}

export default SkipToContent
