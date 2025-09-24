import React from "react";

const StyledList = ({ items, className = "" }) => {
  const defaultItems = [
    "First list item with hover effect",
    "Second list item with hover effect",
    "Third list item with hover effect",
    "Fourth list item with hover effect",
  ];

  const listItems = items || defaultItems;

  return (
    <ul className={`list-disc list-inside pl-5 space-y-2 ${className}`}>
      {listItems.map((item, index) => (
        <li
          key={index}
          className="hover:text-blue-600 transition-colors duration-200 cursor-pointer"
        >
          {item}
        </li>
      ))}
    </ul>
  );
};

export default StyledList;
