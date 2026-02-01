import React from 'react';
import { motion } from 'framer-motion';
interface ScannerOverlayProps {
  isScanning: boolean;
}
export function ScannerOverlay({ isScanning }: ScannerOverlayProps) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
      {/* Dark overlay with cutout */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Scanner Frame */}
      <div className="relative w-72 h-48 border-2 border-white/30 rounded-lg overflow-hidden">
        {/* Corner Markers */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-white rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-white rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-white rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-white rounded-br-lg" />

        {/* Scanning Line Animation */}
        {isScanning &&
        <motion.div
          initial={{
            top: 0,
            opacity: 0
          }}
          animate={{
            top: ['0%', '100%', '0%'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            ease: 'linear',
            repeat: Infinity
          }}
          className="absolute left-0 right-0 h-1 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)]" />

        }

        {/* Scanning Glow */}
        {isScanning &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: [0, 0.3, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity
          }}
          className="absolute inset-0 bg-blue-500/20" />

        }
      </div>

      <p className="relative mt-8 text-white font-medium text-sm bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm">
        {isScanning ?
        'Analizando imagen...' :
        'Alineá el monitor dentro del recuadro'}
      </p>
    </div>);

}