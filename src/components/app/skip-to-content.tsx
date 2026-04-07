export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-[100] focus:w-auto focus:h-auto focus:rounded-base focus:border-2 focus:border-border focus:bg-main focus:px-4 focus:py-2 focus:font-heading focus:text-main-foreground focus:shadow-shadow focus:outline-none"
    >
      Skip to content
    </a>
  )
}
