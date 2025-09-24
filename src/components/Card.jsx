import React from "react";
import Button from "./Button";
import ImageWithHover from "./ImageWithHover";

const Card = ({
  image,
  title = "Card Title",
  description = "This is a sample card description with some content to demonstrate the card layout.",
  buttonText = "Learn More",
  onButtonClick,
  className = "",
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}
    >
      <div className="aspect-video w-full overflow-hidden">
        <ImageWithHover
          src={
            image ||
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
          }
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
        <Button onClick={onButtonClick} className="w-full">
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default Card;
