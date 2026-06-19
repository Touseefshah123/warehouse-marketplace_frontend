import { FC } from "react";

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

const Icon_Checked: FC<IconProps> = ({
    size = 65,
    color = "#006747",
    className
}) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 65 65"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M62.5 29.7572V32.5172C62.4963 38.9864 60.4015 45.2812 56.528 50.4626C52.6545 55.6441 47.2099 59.4346 41.0061 61.2689C34.8023 63.1031 28.1718 62.8829 22.1034 60.6409C16.035 58.399 10.854 54.2555 7.33288 48.8284C3.8118 43.4013 2.13937 36.9814 2.56503 30.5261C2.99069 24.0709 5.49162 17.9262 9.69484 13.0084C13.8981 8.09063 19.5784 4.66332 25.8886 3.23761C32.1988 1.8119 38.8008 2.46418 44.71 5.09717M23.5 29.5168L32.5 38.5168L62.5 8.51685"
                stroke={color}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default Icon_Checked;