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
      <div className="relative aspect-4/3 w-full border-b-2 border-border">
        <Image
          className="object-cover"
          src={imageUrl}
          alt={caption}
          fill
          sizes="(max-width: 768px) 100vw, 250px"
        />
      </div>
      <figcaption className="text-main-foreground p-4">{caption}</figcaption>
    </figure>
  )
}
