import React from 'react'
import { cn } from "../utils/cn"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger";
}

export const Button: React.FC<ButtonProps> = ({
    className = '',
    children,
    variant = 'primary',
    ...props
}) => {

    const baseStyle = "border-2 border-black px-5 py-3 font-semibold text-black shadow-[4px_4px_0_0] hover:translate-1 hover:shadow-none focus:outline-0 cursor-pointer rounded-md"

    const variantStyle = {
        primary: "bg-yellow-300",
        secondary: "bg-blue-300",
        danger: "bg-red-300",
        success: "bg-green-300",
    }

    return (
        <button className={cn(baseStyle, variantStyle[variant], className)} {...props}>
            {children}
        </button>
    )
}