
import React, { useRef, useState, useCallback, useEffect } from 'react';

interface CameraViewProps {
  onCapture: (imageData: string) => void;
  isAnalyzing: boolean;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, isAnalyzing }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setHasPermission(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setHasPermission(false);
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const imageData = canvasRef.current.toDataURL('image/jpeg', 0.8);
        onCapture(imageData);
      }
    }
  };

  if (hasPermission === false) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-2xl border border-red-200">
        <p className="text-red-600 font-medium text-center">Camera access was denied. Please enable camera permissions to use this feature.</p>
        <button 
          onClick={startCamera}
          className="mt-4 px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-3xl shadow-2xl bg-black aspect-[4/3]">
      {hasPermission === null && (
        <div className="absolute inset-0 flex items-center justify-center text-white bg-neutral-900">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border-4 border-t-indigo-500 border-indigo-200 animate-spin mb-4"></div>
            <p>Requesting camera access...</p>
          </div>
        </div>
      )}
      
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        muted 
        className="w-full h-full object-cover scale-x-[-1]"
      />
      
      <canvas ref={canvasRef} className="hidden" />

      {/* Face Guide Overlay */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-64 h-80 border-2 border-dashed border-white/50 rounded-[100px] flex items-center justify-center">
          <div className="text-white/40 text-xs font-medium uppercase tracking-widest text-center mt-64">
            Position Face Here
          </div>
        </div>
      </div>

      {!isAnalyzing && hasPermission && (
        <div className="absolute bottom-8 inset-x-0 flex justify-center">
          <button 
            onClick={captureFrame}
            className="group relative flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg transition-transform active:scale-95"
          >
            <div className="w-16 h-16 rounded-full border-4 border-indigo-600 group-hover:border-indigo-500 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-3 h-3 bg-indigo-600 rounded-full animate-ping"></div>
            </div>
          </button>
        </div>
      )}

      {isAnalyzing && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-10">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg font-medium tracking-wide">Analyzing your facial features...</p>
          <p className="text-neutral-400 text-sm mt-2">Using Gemini 3 Flash AI</p>
        </div>
      )}
    </div>
  );
};

export default CameraView;
