import React from "react";

const ResponsiveHeading = ({ children, className = "" }) => {
  return (
    <h2
      className={`
        text-xl 
        md:text-3xl 
        lg:text-5xl 
        font-bold 
        bg-gradient-to-r from-purple-600 to-blue-600 
        bg-clip-text 
        text-transparent
        ${className}
      `}
    >
      {children}
    </h2>
  );
};

export default ResponsiveHeading;
