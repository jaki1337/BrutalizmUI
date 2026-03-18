import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className={cn(
        buttonVariants({ variant: "default" }),
        "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50",
      )}
    >
      Skip to content
    </a>
  )
}
