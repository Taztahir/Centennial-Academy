import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "motion/react"

const AccordionContext = React.createContext<{
  activeValue: string | null
  setActiveValue: (val: string | null) => void
  collapsible: boolean
} | null>(null)

export function Accordion({
  children,
  type = "single",
  collapsible = true,
  className,
  ...props
}: {
  children: React.ReactNode
  type?: "single" | "multiple"
  collapsible?: boolean
  className?: string
}) {
  const [activeValue, setActiveValue] = React.useState<string | null>(null)

  return (
    <AccordionContext.Provider value={{ activeValue, setActiveValue, collapsible }}>
      <div className={cn("space-y-3", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

const AccordionItemContext = React.createContext<{
  value: string
  isOpen: boolean
} | null>(null)

export function AccordionItem({
  value,
  children,
  className,
  ...props
}: {
  value: string
  children: React.ReactNode
  className?: string
}) {
  const ctx = React.useContext(AccordionContext)
  if (!ctx) return null
  const isOpen = ctx.activeValue === value

  return (
    <AccordionItemContext.Provider value={{ value, isOpen }}>
      <div
        data-state={isOpen ? "open" : "closed"}
        className={cn("border-b border-white/5", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

export function AccordionTrigger({
  children,
  className,
  ...props
}: {
  children: React.ReactNode
  className?: string
}) {
  const ctx = React.useContext(AccordionContext)
  const itemCtx = React.useContext(AccordionItemContext)
  if (!ctx || !itemCtx) return null

  const handleToggle = () => {
    if (itemCtx.isOpen) {
      if (ctx.collapsible) {
        ctx.setActiveValue(null)
      }
    } else {
      ctx.setActiveValue(itemCtx.value)
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      data-state={itemCtx.isOpen ? "open" : "closed"}
      className={cn(
        "flex w-full items-center justify-between py-5 font-medium transition-all hover:text-white text-left",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function AccordionContent({
  children,
  className,
  ...props
}: {
  children: React.ReactNode
  className?: string
}) {
  const itemCtx = React.useContext(AccordionItemContext)
  if (!itemCtx) return null

  return (
    <AnimatePresence initial={false}>
      {itemCtx.isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          style={{ overflow: "hidden" }}
        >
          <div className={cn("text-neutral-400 font-light", className)} {...props}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
