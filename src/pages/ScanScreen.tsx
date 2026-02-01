import React, { useEffect, useState } from 'react';
import { X, Camera, AlertCircle, RefreshCw } from 'lucide-react';
import { ScannerOverlay } from '../components/ScannerOverlay';
import { useCamera, CameraStatus } from '../hooks/useCamera';
import { motion, AnimatePresence } from 'framer-motion';
interface ScanScreenProps {
  onCapture: (imageData?: string) => void;
  onCancel: () => void;
}
export function ScanScreen({ onCapture, onCancel }: ScanScreenProps) {
  const [isScanning, setIsScanning] = useState(false);
  const { videoRef, status, error, startCamera, stopCamera, captureFrame } =
  useCamera();
  // Start camera when component mounts
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);
  const handleCapture = () => {
    setIsScanning(true);
    // Capture the frame from camera
    const imageData = captureFrame();
    // Simulate processing time with scanning animation
    setTimeout(() => {
      onCapture(imageData || undefined);
    }, 1500);
  };
  const handleRetry = () => {
    startCamera();
  };
  return (
    <div className="fixed inset-0 bg-black flex flex-col z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
        <button
          onClick={onCancel}
          className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">

          <X size={24} />
        </button>
        <div className="px-3 py-1 bg-black/30 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-green-500' : status === 'requesting' ? 'bg-yellow-500 animate-pulse' : 'bg-red-500'}`} />

          <span className="text-xs font-medium text-white/90">
            {status === 'active' ?
            'Cámara activa' :
            status === 'requesting' ?
            'Solicitando...' :
            'Modo Escáner'}
          </span>
        </div>
        <div className="w-10" />
      </div>

      {/* Camera View */}
      <div className="flex-1 relative overflow-hidden bg-slate-900">
        {/* Live Camera Feed */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover ${status === 'active' ? 'opacity-100' : 'opacity-0'}`} />


        {/* Fallback gradient when camera not active */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 transition-opacity duration-300 ${status === 'active' ? 'opacity-0' : 'opacity-100'}`} />


        {/* Camera Status Overlays */}
        <AnimatePresence mode="wait">
          {status === 'requesting' &&
          <motion.div
            key="requesting"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-30">

              <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
              <p className="text-white font-medium">
                Solicitando acceso a la cámara...
              </p>
              <p className="text-white/60 text-sm mt-2">
                Por favor, permite el acceso cuando se solicite
              </p>
            </motion.div>
          }

          {(status === 'denied' ||
          status === 'error' ||
          status === 'unsupported') &&
          <motion.div
            key="error"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-30 p-6">

              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <p className="text-white font-medium text-center mb-2">
                {status === 'denied' ?
              'Acceso denegado' :
              status === 'unsupported' ?
              'No soportado' :
              'Error de cámara'}
              </p>
              <p className="text-white/60 text-sm text-center max-w-xs mb-6">
                {error}
              </p>
              {status !== 'unsupported' &&
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors">

                  <RefreshCw size={16} />
                  Reintentar
                </button>
            }
              <button
              onClick={() => onCapture()}
              className="mt-4 text-white/50 text-sm underline">

                Continuar sin cámara (modo demo)
              </button>
            </motion.div>
          }
        </AnimatePresence>

        {/* Scanner Overlay - only show when camera is active or idle */}
        {(status === 'active' || status === 'idle') &&
        <ScannerOverlay isScanning={isScanning} />
        }
      </div>

      {/* Controls */}
      <div className="bg-black p-8 pb-12 flex flex-col items-center justify-center relative z-20">
        <button
          onClick={handleCapture}
          disabled={isScanning || status !== 'active' && status !== 'idle'}
          className={`w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition-all ${isScanning || status !== 'active' && status !== 'idle' ? 'scale-90 opacity-50' : 'hover:scale-105 active:scale-95'}`}
          aria-label="Capturar">

          <div
            className={`w-16 h-16 rounded-full transition-colors ${status === 'active' ? 'bg-white' : 'bg-white/50'}`} />

        </button>
        <p className="text-white/50 text-xs mt-4 font-medium">
          {status === 'active' ? 'Toca para capturar' : 'Esperando cámara...'}
        </p>
      </div>
    </div>);

}