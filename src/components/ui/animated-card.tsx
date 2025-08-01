import { Card } from "./card"
import { cn } from "../../lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function AnimatedCard({ children, className, hover = true }: AnimatedCardProps) {
  return (
    <Card className={cn(
      "transition-all duration-300 ease-in-out",
      hover && "hover:scale-105 hover:shadow-lg",
      "animate-in slide-in-from-bottom-4 duration-500",
      className
    )}>
      {children}
    </Card>
  )
}