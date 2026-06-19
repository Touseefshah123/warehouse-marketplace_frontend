import { cn } from "@/lib/utils"
import { FC, ReactNode } from "react"

type IProps = {
    children: ReactNode,
    className?: string
}

const Heading1: FC<IProps> = ({ children, className }) => {
    return (
        <h1 className={cn("text-primary font-bold text-5xl text-center", className)}>{children}</h1>
    )
}

export default Heading1