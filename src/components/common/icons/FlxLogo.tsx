import React from "react";

interface FlxLogoProps {
  color?: string;
  width?: string | number;
  height?: string | number;
  className?: string;
}

const FlxLogo: React.FC<FlxLogoProps> = ({
  color = "#006747",
  width = "150",
  height = "48",
  className,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 150 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M123.377 17.1381L138.082 0H150L129.286 24.0669L149.866 48H138.015L123.377 30.9958L108.807 48H96.9226L117.469 24.0669L96.8554 0H108.673L123.377 17.1381Z"
        fill={color}
      />
      <path
        d="M94.9754 48H55.1589C54.5322 48 53.9503 47.8884 53.4132 47.6653C52.876 47.4421 52.406 47.1409 52.0031 46.7615C51.6227 46.3598 51.3205 45.8912 51.0967 45.3556C50.8729 44.8201 50.761 44.2399 50.761 43.6151V0H59.4897V39.2971H94.9754V48Z"
        fill={color}
      />
      <path
        d="M39.8165 28.3849H12.2202V19.6151H39.8165V28.3849ZM43.7108 8.70293H8.72874V48H0V4.38494C0 3.78243 0.111907 3.21339 0.335721 2.67782C0.559534 2.14226 0.861683 1.67364 1.24217 1.27197C1.64503 0.870293 2.11504 0.55788 2.65219 0.334728C3.18935 0.111576 3.77126 0 4.39794 0H43.7108V8.70293Z"
        fill={color}
      />
    </svg>
  );
};

export default FlxLogo;
