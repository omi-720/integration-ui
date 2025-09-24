import React, { useState } from "react";
import Button from "./Button";

const InputForm = ({ className = "" }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white p-6 rounded-lg shadow-lg ${className}`}
    >
      <div className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="
              w-full 
              px-4 py-3 
              border border-gray-300 
              rounded-lg 
              focus:outline-none 
              focus:ring-2 
              focus:ring-blue-500 
              focus:border-transparent 
              transition-all 
              duration-200
            "
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="
              w-full 
              px-4 py-3 
              border border-gray-300 
              rounded-lg 
              focus:outline-none 
              focus:ring-2 
              focus:ring-blue-500 
              focus:border-transparent 
              transition-all 
              duration-200
            "
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="
              w-full 
              px-4 py-3 
              border border-gray-300 
              rounded-lg 
              focus:outline-none 
              focus:ring-2 
              focus:ring-blue-500 
              focus:border-transparent 
              transition-all 
              duration-200
            "
            placeholder="Enter your password"
            required
          />
        </div>

        <Button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white">
          Submit
        </Button>
      </div>
    </form>
  );
};

export default InputForm;
