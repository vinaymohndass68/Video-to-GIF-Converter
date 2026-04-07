
import React, { useCallback, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        if (e.dataTransfer.files[0].type.startsWith('video/')) {
          onFileSelect(e.dataTransfer.files[0]);
        }
        e.dataTransfer.clearData();
      }
    }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-all duration-300 ${
        isDragging ? 'border-purple-500 bg-purple-900/30' : 'border-gray-600 hover:border-purple-500 hover:bg-gray-700/50'
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        type="file"
        id="file-upload"
        className="absolute w-full h-full opacity-0 cursor-pointer"
        accept="video/*"
        onChange={handleFileChange}
      />
      <div className="text-center pointer-events-none">
        <UploadIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <p className="text-lg font-semibold text-gray-200">
          <label htmlFor="file-upload" className="text-purple-400 cursor-pointer hover:underline">
            Click to upload
          </label>{" "}
          or drag and drop a video
        </p>
        <p className="text-sm text-gray-500 mt-1">Any video format (MP4, MOV, AVI, etc.)</p>
      </div>
    </div>
  );
};

export default FileUpload;
