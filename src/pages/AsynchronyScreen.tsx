import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Video,
  AlertCircle,
  RefreshCw,
  FileText } from
'lucide-react';
import { Button } from '../components/Button';
import { AsynchronyResultCard } from '../components/AsynchronyResultCard';
import { useAsynchronyDetection } from '../hooks/useAsynchronyDetection';
import { AsynchronyAIResult, AsynchronyType } from '../data/asynchronyTypes';
interface AsynchronyScreenProps {
  onComplete: (result: AsynchronyAIResult) => void;
  onBack: () => void;
  onSkip: () => void;
}
export function AsynchronyScreen({
  onComplete,
  onBack,
  onSkip
}: AsynchronyScreenProps) {
  const {
    videoRef,
    status,
    error,
    progress,
    result,
    startCamera,
    stopCamera,
    startRecording,
    confirmLabel,
    reset
  } = useAsynchronyDetection();
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);
  const handleConfirmLabel = (label: AsynchronyType) => {
    confirmLabel(label);
  };
  const handleContinue = () => {
    if (result) {
      onComplete(result);
    }
  };
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="bg-slate-900/90 backdrop-blur-md px-4 py-4 flex items-center gap-3 border-b border-slate-800 sticky top-0 z-20">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors">

          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-white flex items-center gap-2">
            Asincronías
            <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-violet-500/20 text-violet-300 rounded border border-violet-500/30">
              IA BETA
            </span>
          </h1>
          <p className="text-xs text-slate-400">
            Detección de patrones en curvas
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {status !== 'complete' ?
        <>
            {/* Video Area */}
            <div className="relative flex-1 min-h-[300px] bg-black">
              {/* Live Video Feed */}
              <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover ${status === 'ready' || status === 'recording' ? 'opacity-100' : 'opacity-0'}`} />


              {/* Fallback gradient */}
              <div
              className={`absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 transition-opacity ${status === 'ready' || status === 'recording' ? 'opacity-0' : 'opacity-100'}`} />


              {/* Scanner Overlay for Curves */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[90%] max-w-sm h-32 border-2 border-dashed border-violet-400/50 rounded-lg relative">
                  {/* Corner markers */}
                  <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-violet-400 rounded-tl" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-violet-400 rounded-tr" />
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-violet-400 rounded-bl" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-violet-400 rounded-br" />

                  {/* Waveform hint lines */}
                  <div className="absolute inset-4 flex flex-col justify-center gap-2 opacity-30">
                    <div className="h-px bg-violet-400" />
                    <div className="h-px bg-violet-400" />
                  </div>
                </div>
              </div>

              {/* Recording Indicator */}
              <AnimatePresence>
                {status === 'recording' &&
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9
                }}
                className="absolute top-4 left-4 flex items-center gap-2 bg-red-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full">

                    <motion.div
                  animate={{
                    opacity: [1, 0.3, 1]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity
                  }}
                  className="w-2 h-2 bg-white rounded-full" />

                    <span className="text-white text-sm font-bold">REC</span>
                  </motion.div>
              }
              </AnimatePresence>

              {/* Status Overlays */}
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
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/70">

                    <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mb-4" />
                    <p className="text-white font-medium">
                      Solicitando cámara...
                    </p>
                  </motion.div>
              }

                {status === 'analyzing' &&
              <motion.div
                key="analyzing"
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                exit={{
                  opacity: 0
                }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">

                    <div className="relative mb-4">
                      <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Video className="w-6 h-6 text-violet-400" />
                      </div>
                    </div>
                    <p className="text-white font-medium">
                      Analizando curvas...
                    </p>
                    <p className="text-violet-300 text-sm mt-1">
                      Procesando con IA
                    </p>
                  </motion.div>
              }

                {status === 'error' &&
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
                className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-6">

                    <div className="w-14 h-14 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                      <AlertCircle className="w-7 h-7 text-red-400" />
                    </div>
                    <p className="text-white font-medium text-center mb-2">
                      Error de cámara
                    </p>
                    <p className="text-slate-400 text-sm text-center mb-4">
                      {error}
                    </p>
                    <button
                  onClick={() => startCamera()}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors">

                      <RefreshCw size={16} />
                      Reintentar
                    </button>
                  </motion.div>
              }
              </AnimatePresence>

              {/* Instruction Text */}
              {(status === 'ready' || status === 'recording') &&
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <div className="bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
                    <p className="text-white text-sm font-medium">
                      {status === 'recording' ?
                  `Grabando... ${Math.ceil((100 - progress) / 10)}s` :
                  'Enfocá las curvas de flujo/presión'}
                    </p>
                  </div>
                </div>
            }
            </div>

            {/* Progress Bar */}
            {status === 'recording' &&
          <div className="h-1 bg-slate-800">
                <motion.div
              className="h-full bg-violet-500"
              initial={{
                width: 0
              }}
              animate={{
                width: `${progress}%`
              }}
              transition={{
                duration: 0.1
              }} />

              </div>
          }

            {/* Controls */}
            <div className="bg-slate-900 p-6 pb-10 border-t border-slate-800">
              <div className="max-w-md mx-auto space-y-4">
                {status === 'ready' &&
              <Button
                onClick={startRecording}
                fullWidth
                size="lg"
                className="bg-violet-600 hover:bg-violet-700 focus:ring-violet-600">

                    <Video className="mr-2 w-5 h-5" />
                    Grabar 10 segundos
                  </Button>
              }

                {(status === 'idle' ||
              status === 'requesting' ||
              status === 'error') &&
              <Button
                onClick={onSkip}
                variant="ghost"
                fullWidth
                className="text-slate-400 hover:text-white">

                    Omitir este paso
                  </Button>
              }
              </div>
            </div>
          </> /* Results View */ :

        <div className="flex-1 bg-slate-50 overflow-y-auto">
            <div className="max-w-md mx-auto p-4 space-y-4 pb-32">
              {result &&
            <AsynchronyResultCard
              result={result}
              onConfirmLabel={handleConfirmLabel} />

            }

              {/* Educational Note */}
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <h4 className="font-semibold text-slate-900 mb-2">
                  ¿Qué son las asincronías?
                </h4>
                <p className="text-sm text-slate-600">
                  Las asincronías paciente-ventilador ocurren cuando hay
                  descoordinación entre el esfuerzo respiratorio del paciente y
                  el soporte del ventilador. Pueden aumentar el trabajo
                  respiratorio, causar disconfort y prolongar la ventilación
                  mecánica.
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200">
              <div className="max-w-md mx-auto flex gap-3">
                <Button onClick={reset} variant="outline" className="flex-1">
                  <RefreshCw size={16} className="mr-2" />
                  Repetir
                </Button>
                <Button
                onClick={handleContinue}
                className="flex-1"
                disabled={!result?.user_confirmed_label}>

                  <FileText size={16} className="mr-2" />
                  Continuar
                </Button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>);

}