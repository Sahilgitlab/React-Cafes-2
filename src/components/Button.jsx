import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    onClick,
    type = 'button',
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "border-transparent text-white bg-orange-600 hover:bg-orange-700 focus:ring-orange-500",
        secondary: "border-transparent text-orange-600 bg-orange-100 hover:bg-orange-200 focus:ring-orange-500",
        outline: "border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-orange-500",
        ghost: "border-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
