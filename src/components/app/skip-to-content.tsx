export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-main focus:text-main-foreground focus:shadow-shadow focus:border-2 focus:border-border px-4 py-2 font-heading rounded-base"
    >
      Skip to content
    </a>
  )
}
