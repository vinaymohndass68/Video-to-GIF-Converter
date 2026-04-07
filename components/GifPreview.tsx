
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { RetryIcon } from './icons/RetryIcon';

interface GifPreviewProps {
  gifUrl: string;
  onReset: () => void;
}

const GifPreview: React.FC<GifPreviewProps> = ({ gifUrl, onReset }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-blue-400">
        Conversion Successful!
      </h2>
      <img
        src={gifUrl}
        alt="Generated GIF"
        className="max-w-full max-h-[400px] rounded-lg border-2 border-gray-600 shadow-lg mb-6"
      />
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href={gifUrl}
          download="converted.gif"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors shadow-md"
        >
          <DownloadIcon className="w-5 h-5" />
          Download GIF
        </a>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors"
        >
          <RetryIcon className="w-5 h-5" />
          Convert Another
        </button>
      </div>
    </div>
  );
};

export default GifPreview;
