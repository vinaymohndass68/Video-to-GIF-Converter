
import React from 'react';

interface LoaderProps {
  message: string;
  progress: number;
}

const Loader: React.FC<LoaderProps> = ({ message, progress }) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <p className="text-lg font-semibold text-gray-300">{message}</p>
      <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-purple-500 to-indigo-600 h-4 rounded-full transition-all duration-300 ease-linear"
          style={{ width: `${clampedProgress}%` }}
        ></div>
      </div>
      <p className="text-xl font-bold text-purple-300">{Math.round(clampedProgress)}%</p>
    </div>
  );
};

export default Loader;
