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
      {/*
        ⚡ OPTIMIZATION: Using Next.js Image component for automatic image optimization.
        - Uses 'fill' with a relative parent and 'aspect-4/3' to maintain layout.
        - 'sizes' attribute helps the browser select the most appropriate image size.
      */}
      <div className="relative w-full aspect-4/3">
        <Image
          className="object-cover"
          src={imageUrl}
          fill
          alt={caption}
          sizes="(max-width: 768px) 100vw, 250px"
        />
      </div>
      <figcaption className="border-t-2 text-main-foreground border-border p-4">
        {caption}
      </figcaption>
    </figure>
  )
}
