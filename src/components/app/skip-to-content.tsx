export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-main focus:shadow-shadow focus:border-2 focus:px-4 focus:py-2 focus:text-main-foreground focus:font-heading focus:rounded-base border-black"
    >
      Skip to content
    </a>
  )
}
