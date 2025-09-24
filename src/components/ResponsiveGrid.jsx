import React from "react";
import Card from "./Card";

const ResponsiveGrid = ({ className = "" }) => {
  const cardData = [
    {
      title: "Web Development",
      description:
        "Learn modern web development with React, Tailwind CSS, and JavaScript.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
    },
    {
      title: "Mobile Apps",
      description:
        "Build amazing mobile applications with React Native and modern tools.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
    },
    {
      title: "UI/UX Design",
      description:
        "Create beautiful user interfaces and experiences with design systems.",
      image:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=250&fit=crop",
    },
    {
      title: "Data Science",
      description:
        "Analyze data and build machine learning models with Python and R.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    },
    {
      title: "Cloud Computing",
      description:
        "Deploy and scale applications using cloud platforms like AWS and Azure.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop",
    },
    {
      title: "Cybersecurity",
      description:
        "Protect systems and data with modern cybersecurity practices.",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=250&fit=crop",
    },
  ];

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}
    >
      {cardData.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          description={card.description}
          image={card.image}
          buttonText="Learn More"
          onButtonClick={() => console.log(`Clicked on ${card.title}`)}
        />
      ))}
    </div>
  );
};

export default ResponsiveGrid;
