import React from "react";

const Button = ({ children, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-6 py-3 
        rounded-lg 
        bg-gray-200 
        hover:bg-gray-300 
        active:bg-gray-400 
        transition-colors duration-200 
        font-medium 
        focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
