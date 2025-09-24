import React from "react";

const ImageWithHover = ({ src, alt, className = "" }) => {
  return (
    <div className={`inline-block ${className}`}>
      <img
        src={
          src ||
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop"
        }
        alt={alt || "Sample image"}
        className="
          rounded-xl 
          shadow-lg 
          hover:scale-105 
          transition-transform 
          duration-300 
          ease-in-out
          max-w-full
          h-auto
        "
      />
    </div>
  );
};

export default ImageWithHover;
