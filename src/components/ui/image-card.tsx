import Image from "next/image"

import { cn } from "@/lib/utils"

type Props = {
  imageUrl: string
  caption: string
  className?: string
}

export default function ImageCard({ imageUrl, caption, className }: Props) {
  return (
    <figure
      className={cn(
        "w-[250px] overflow-hidden rounded-base border-2 border-border bg-main font-base shadow-shadow",
        className,
      )}
    >
      <div className="relative aspect-4/3 w-full">
        {/* ⚡ Bolt: Using Next.js Image with 'fill' for responsive layout and 'unoptimized' for external URLs while still benefiting from lazy loading */}
        <Image
          className="object-cover"
          src={imageUrl}
          alt={caption}
          fill
          unoptimized
        />
      </div>
      <figcaption className="border-t-2 border-border p-4 text-main-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}
