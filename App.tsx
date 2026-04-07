
import React, { useState, useEffect, useCallback } from 'react';
import { AppState } from './types';
import { convertVideoToGif, loadFFmpeg } from './services/converter';
import FileUpload from './components/FileUpload';
import Loader from './components/Loader';
import GifPreview from './components/GifPreview';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [gifUrl, setGifUrl] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFileSelect = (file: File) => {
    setVideoFile(file);
    setAppState(AppState.LOADING);
  };

  const resetApp = useCallback(() => {
    if (gifUrl) {
      URL.revokeObjectURL(gifUrl);
    }
    setVideoFile(null);
    setGifUrl('');
    setProgress(0);
    setErrorMessage('');
    setAppState(AppState.IDLE);
  }, [gifUrl]);

  const convert = useCallback(async () => {
    if (!videoFile) return;

    try {
      setAppState(AppState.LOADING);
      setProgress(0);
      await loadFFmpeg((p) => setProgress(p * 100));

      setAppState(AppState.CONVERTING);
      setProgress(0);
      const gifData = await convertVideoToGif(videoFile, (p) => setProgress(p * 100));
      
      const url = URL.createObjectURL(new Blob([gifData], { type: 'image/gif' }));
      setGifUrl(url);
      setAppState(AppState.DONE);
    } catch (error) {
      console.error('Conversion failed:', error);
      setErrorMessage('An error occurred during conversion. The video format might not be supported or the file is too large.');
      setAppState(AppState.ERROR);
    }
  }, [videoFile]);

  useEffect(() => {
    if (appState === AppState.LOADING && videoFile) {
      convert();
    }
  }, [appState, videoFile, convert]);


  const renderContent = () => {
    switch (appState) {
      case AppState.IDLE:
        return <FileUpload onFileSelect={handleFileSelect} />;
      case AppState.LOADING:
        return <Loader message="Loading FFMPEG Core..." progress={progress} />;
      case AppState.CONVERTING:
        return <Loader message="Converting Video to GIF..." progress={progress} />;
      case AppState.DONE:
        return <GifPreview gifUrl={gifUrl} onReset={resetApp} />;
      case AppState.ERROR:
        return (
          <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg">
            <h2 className="text-xl font-bold text-red-400 mb-4">Conversion Failed</h2>
            <p className="text-red-300 mb-6">{errorMessage}</p>
            <button
              onClick={resetApp}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
          Video to GIF Converter
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          Convert videos to high-quality GIFs right in your browser.
        </p>
      </header>
      <main className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-purple-900/20">
        <div className="p-6 md:p-10">
          {renderContent()}
        </div>
      </main>
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>Powered by FFMPEG.wasm. All processing is done locally on your device.</p>
        <p>Note: Larger files may take longer to process and consume more memory.</p>
      </footer>
    </div>
  );
}
