import { useState, useRef, useEffect } from 'react';
import { Camera, X } from 'lucide-react';
import { Language } from '../types';

interface CameraCaptureProps {
  onCapture: (base64Image: string) => void;
  lang: Language;
}

export default function CameraCapture({ onCapture, lang }: CameraCaptureProps) {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isCameraOpen && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error("Camera access denied or failed", err);
          setIsCameraOpen(false);
          alert(lang === "it" ? "Impossibile accedere alla fotocamera." : "Unable to access the camera.");
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCameraOpen, lang]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
        setIsCameraOpen(false);
      }
    }
  };

  return (
    <div className="w-full">
      {!isCameraOpen ? (
        <button
          type="button"
          onClick={() => setIsCameraOpen(true)}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <Camera className="w-4 h-4" />
          {lang === "it" ? "Scatta foto ricevuta" : "Take receipt photo"}
        </button>
      ) : (
        <div className="relative w-full rounded-xl overflow-hidden bg-black flex flex-col items-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-48 object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          <div className="absolute top-2 right-2">
             <button 
               type="button"
               onClick={() => setIsCameraOpen(false)}
               className="p-1 bg-black/50 text-white rounded-full hover:bg-black/70"
             >
               <X className="w-5 h-5" />
             </button>
          </div>
          
          <div className="absolute bottom-3 left-0 right-0 flex justify-center">
            <button
              type="button"
              onClick={handleCapture}
              className="w-12 h-12 bg-white rounded-full border-4 border-slate-300 shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
            >
              <div className="w-10 h-10 bg-white rounded-full"></div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
