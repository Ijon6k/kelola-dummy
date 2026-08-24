import React from "react";

const PlusCircleIcon = ({ size = 24, color = "currentColor", ...props }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props} // Untuk handle onClick, className, dll
        >
            <path
                d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2Z"
                fill={color}
            />
        </svg>
    );
};

export default PlusCircleIcon;
