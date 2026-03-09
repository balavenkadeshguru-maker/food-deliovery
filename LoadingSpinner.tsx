import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-black to-gray-500 flex items-center justify-center">
      <div className="text-center">
        <div className="relative ml-16">
          <div className="w-32 h-32 border-4 border-white border-opacity-30 rounded-full animate-spin"></div>
          <div className="absolute top-0 left-0 w-32 h-32 border-4 border-transparent border-t-white rounded-full animate-spin"></div>
        </div>
        <h2 className="text-white text-2xl font-bold mt-6 animate-pulse">HG BITES</h2>
        <p className="text-white text-opacity-80 mt-2">Preparing your delicious experience...</p>
      </div>
    </div>
  );
}