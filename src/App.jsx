import React from "react";
import Navbar from "./components/Navbar";
import Button from "./components/Button";
import ImageWithHover from "./components/ImageWithHover";
import ResponsiveHeading from "./components/ResponsiveHeading";
import StyledList from "./components/StyledList";
import Card from "./components/Card";
import StyledTable from "./components/StyledTable";
import InputForm from "./components/InputForm";
import ResponsiveGrid from "./components/ResponsiveGrid";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-b from-blue-50 to-white py-16 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <ResponsiveHeading className="mb-6">
            Tailwind CSS UI Components
          </ResponsiveHeading>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Explore beautiful, responsive UI components built with Tailwind CSS.
            Each component demonstrates different styling techniques and
            responsive design patterns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button onClick={() => console.log("Primary button clicked")}>
              Get Started
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white">
              Learn More
            </Button>
          </div>
          <div className="max-w-md mx-auto">
            <ImageWithHover
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
              alt="Hero image showcasing modern web development"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Components Showcase Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Component Examples
          </h2>

          {/* Button Examples */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Button Styling
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button>Default Button</Button>
              <Button className="bg-green-200 hover:bg-green-300 active:bg-green-400">
                Success Button
              </Button>
              <Button className="bg-red-200 hover:bg-red-300 active:bg-red-400">
                Danger Button
              </Button>
            </div>
          </div>

          {/* List Examples */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Styled List
            </h3>
            <div className="max-w-md">
              <StyledList />
            </div>
          </div>

          {/* Single Card Example */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Card Component
            </h3>
            <div className="max-w-sm mx-auto">
              <Card
                title="Sample Card"
                description="This is a beautiful card component with an image, title, description, and button."
                buttonText="View Details"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Responsive Grid */}
      <section id="about" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Features Grid
          </h2>
          <ResponsiveGrid />
        </div>
      </section>

      {/* Table Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Data Table
          </h2>
          <StyledTable />
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Contact Form
          </h2>
          <InputForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300">
            Built with React, Vite, and Tailwind CSS
          </p>
          <p className="text-gray-400 text-sm mt-2">
            © 2024 TailwindUI Demo. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
