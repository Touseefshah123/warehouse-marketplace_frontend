import Link from "next/link";

type IProps = {
    to: string;
    children: React.ReactNode;
    className?: string;
    newTab?: boolean;
}
const LinkComponent = ({ to, children, className, newTab }: IProps) => {
    return (
        <Link
            href={to}
            target={newTab ? "_blank" : "_self"}
            className={className}
        >
            {children}
        </Link>
    )
}

export default LinkComponent