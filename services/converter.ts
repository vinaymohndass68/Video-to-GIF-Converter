import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;

export const loadFFmpeg = async (onProgress: (progress: number) => void): Promise<void> => {
  if (ffmpeg && ffmpeg.loaded) {
    onProgress(1);
    return;
  }
  
  ffmpeg = new FFmpeg();
  
  ffmpeg.on('log', ({ message }) => {
    console.log(message);
  });

  ffmpeg.on('progress', ({ progress }) => {
    onProgress(progress);
  });
  
  const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
    workerURL: await toBlobURL(`${baseURL}/ffmpeg-core.worker.js`, "text/javascript"),
  });
};

export const convertVideoToGif = async (
  videoFile: File,
  onProgress: (progress: number) => void
): Promise<Uint8Array> => {
  if (!ffmpeg || !ffmpeg.loaded) {
    throw new Error('FFMPEG is not loaded.');
  }

  const inputFileName = `input.${videoFile.name.split('.').pop()}`;
  const outputFileName = 'output.gif';

  await ffmpeg.writeFile(inputFileName, await fetchFile(videoFile));

  // High-quality GIF conversion command
  // -vf: filtergraph for video
  // fps=15: set frames per second to 15
  // scale=480:-1: resize video to 480px width, height is auto-calculated
  // split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse: generates a custom color palette for better quality
  const command = [
    '-i',
    inputFileName,
    '-vf',
    'fps=15,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse',
    outputFileName,
  ];
  
  await ffmpeg.exec(command);
  
  const data = await ffmpeg.readFile(outputFileName);

  // Cleanup files from virtual file system
  await ffmpeg.deleteFile(inputFileName);
  await ffmpeg.deleteFile(outputFileName);

  return data as Uint8Array;
};