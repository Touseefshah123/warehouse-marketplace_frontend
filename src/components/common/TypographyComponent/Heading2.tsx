import { cn } from "@/lib/utils"
import { FC, ReactNode } from "react"

type IProps = {
    children: ReactNode,
    className?: string
}

const Heading2: FC<IProps> = ({ children, className }) => {
    return (
        <h2 className={cn("font-bold text-3xl leading-9 tracking-normal", className)}>{children}</h2>
    )
}

export default Heading2