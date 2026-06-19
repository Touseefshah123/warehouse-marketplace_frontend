import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type SearchBarComponentProps = {
  className?: string
  placeholder?: string
  value?: string;
  onValueChange?: (value: string) => void;
}

const SearchBarComponent = ({
  className,
  placeholder = "Search...",
  value,
  onValueChange,
}: SearchBarComponentProps) => {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        aria-label="Search"
        type="search"
        placeholder={placeholder}
        className="h-9 bg-muted/40 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground "
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
      />
    </div>
  )
}

export default SearchBarComponent
