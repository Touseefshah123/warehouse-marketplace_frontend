import { FC } from "react"
import Heading1 from "./Heading1"
import Heading2 from "./Heading2"

type IProps = {
    children: React.ReactNode,
    variant?: 'h1' | 'h2' | 'body-large' | 'body-normal',
    className?: string
}

const TypographyComponent: FC<IProps> = ({ children, variant, className }) => {
    switch (variant) {
        case 'h1':
            return <Heading1 className={className}>{children}</Heading1>
        case 'h2':
            return <Heading2 className={className}>{children}</Heading2>
        case 'body-large':
            return <p className={`text-lg ${className}`}>{children}</p>
        case 'body-normal':
            return <p className={`text-base ${className}`}>{children}</p>
        default:
            return <p className={className}>{children}</p>
    }
}

export default TypographyComponent