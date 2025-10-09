import { useState } from 'react';

const About = ({ limit = 150 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleReadMore = () => setIsExpanded(!isExpanded);

  // Your text goes here
  const text = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
  nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
  reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`;

  const displayText = isExpanded
    ? text
    : text.slice(0, limit) + (text.length > limit ? "..." : "");

  return (
    <div className="max-w-xl mx-auto">
      <p className="text-gray-700 mb-2">{displayText}</p>
      {text.length > limit && (
        <button
          onClick={toggleReadMore}
          className="text-pink-500 font-medium hover:underline transition"
        >
          {isExpanded ? "Show Less" : "Read More"}
        </button>
      )}
    </div>
  );
};

export default About;
