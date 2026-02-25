"use client"

import { Leaf } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <div className="flex items-center justify-center rounded-lg bg-primary p-2">
          <Leaf className="size-5 text-primary-foreground" />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-foreground">
          {"マイ栄養最適化電卓"}
        </h1>
      </div>
    </header>
  )
}
