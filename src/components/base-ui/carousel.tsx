import * as React from "react"
import { cn } from "@/lib/utils"
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2"

const CarouselContext = React.createContext<{
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} | null>(null)

export function Carousel({
  children,
  className,
  opts,
  ...props
}: {
  children: React.ReactNode
  className?: string
  opts?: any
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(true)

  const checkScroll = React.useCallback(() => {
    const el = containerRef.current
    if (!el) return
    setCanScrollPrev(el.scrollLeft > 5)
    setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 5)
  }, [])

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener("scroll", checkScroll, { passive: true })
    window.addEventListener("resize", checkScroll)
    
    // Check after rendering/loading images
    const timer = setTimeout(checkScroll, 150)
    return () => {
      el.removeEventListener("scroll", checkScroll)
      window.removeEventListener("resize", checkScroll)
      clearTimeout(timer)
    }
  }, [checkScroll])

  const scrollPrev = React.useCallback(() => {
    containerRef.current?.scrollBy({ left: -containerRef.current.clientWidth / 2, behavior: "smooth" })
  }, [])

  const scrollNext = React.useCallback(() => {
    containerRef.current?.scrollBy({ left: containerRef.current.clientWidth / 2, behavior: "smooth" })
  }, [])

  return (
    <CarouselContext.Provider value={{ scrollPrev, scrollNext, canScrollPrev, canScrollNext }}>
      <div className={cn("relative w-full", className)} {...props}>
        <div
          ref={containerRef}
          className="w-full overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none"
          style={{ scrollbarWidth: "none" }}
        >
          {children}
        </div>
      </div>
    </CarouselContext.Provider>
  )
}

export function CarouselContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-row", className)}>{children}</div>
}

export function CarouselItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("min-w-0 shrink-0 grow-0 pl-4 snap-start", className)}>{children}</div>
}

export function CarouselPrevious({ className }: { className?: string }) {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) return null
  return (
    <button
      onClick={ctx.scrollPrev}
      disabled={!ctx.canScrollPrev}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 bg-[#141414] text-white transition-opacity hover:opacity-85 disabled:opacity-50",
        className
      )}
      type="button"
      aria-label="Previous slide"
    >
      <HiArrowLeft className="h-4 w-4" />
    </button>
  )
}

export function CarouselNext({ className }: { className?: string }) {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) return null
  return (
    <button
      onClick={ctx.scrollNext}
      disabled={!ctx.canScrollNext}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 bg-[#141414] text-white transition-opacity hover:opacity-85 disabled:opacity-50",
        className
      )}
      type="button"
      aria-label="Next slide"
    >
      <HiArrowRight className="h-4 w-4" />
    </button>
  )
}
