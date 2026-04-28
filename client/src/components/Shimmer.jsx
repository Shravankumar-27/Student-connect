// src/components/Shimmer.jsx
import React from 'react';

const Shimmer = () => {
  return (
    <div className="flex flex-wrap justify-center p-5">
      {Array.from({ length: 36 }).map((_, index) => (
        <div
          key={index}
          className="m-5 w-48 h-72 bg-gray-200 animate-pulse rounded-lg"
        ></div>
      ))}
    </div>
  );
};

export default Shimmer;
