"use client"

import { useEffect, useRef, useState } from "react"

type FadeIntoViewProps = {
    children: React.ReactNode
    threshold?: number
    once?: boolean
}

const FadeIntoView = ({
    children,
    threshold = 0.2,
    once = true,
}: FadeIntoViewProps) => {
    const [isInView, setIsInView] = useState(false)
    const wrapperRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const node = wrapperRef.current
        if (!node) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true)
                    if (once) observer.disconnect()
                } else if (!once) {
                    setIsInView(false)
                }
            },
            { threshold }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [once, threshold])

    return (
        <div
            ref={wrapperRef}
            className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
            {children}
        </div>
    )
}

export default FadeIntoView
