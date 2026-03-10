// @ts-nocheck
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface TocProps {
  items: Array<{
    depth: number
    value: string
    id: string
  }>
}

export function TableOfContents({ items }: TocProps) {
  const itemIds = React.useMemo(() => items.map((item) => item.id), [items])
  const activeHeading = useActiveItem(itemIds)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || !items?.length) {
    return null
  }

  return (
    <nav
      className="overflow-y-auto toc-scrollbar"
      aria-label="Table of contents"
    >
      <h3 className="text-xl p-3 font-bold">On this page</h3>
      <ul className="list-none m-0 p-0">
        {items.map(({ depth, id, value }) => (
          <li
            key={id}
            className="border-t-3 border-t-border last:border-b-3 last:border-b-border"
          >
            <a
              href={`#${id}`}
              aria-current={id === activeHeading ? "location" : undefined}
              className={cn(
                "block text-foreground hover:bg-main/70 hover:text-main-foreground font-base py-1 pr-3",
                depth === 2 ? "pl-3" : depth === 3 ? "pl-6" : "pl-9",
                id === activeHeading &&
                  "bg-main hover:bg-main text-main-foreground",
              )}
            >
              {value}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function useActiveItem(itemIds: string[]) {
  const [activeId, setActiveId] = React.useState(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0% -66%" },
    )

    itemIds?.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      itemIds?.forEach((id) => {
        const element = document.getElementById(id)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [itemIds])

  return activeId
}

interface TreeProps {
  tree: TableOfContents
  depth?: number
  activeItem?: string
}
