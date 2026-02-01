import { useState, useRef, useCallback } from 'react';
import {
  AsynchronyAIResult,
  AsynchronyType,
  generateMockAsynchronyResult } from
'../data/asynchronyTypes';

export type RecordingStatus =
'idle' |
'requesting' |
'ready' |
'recording' |
'analyzing' |
'complete' |
'error';

interface UseAsynchronyDetectionReturn {
  videoRef: React.RefObject<HTMLVideoElement>;
  status: RecordingStatus;
  error: string | null;
  progress: number; // 0-100
  result: AsynchronyAIResult | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  startRecording: () => void;
  confirmLabel: (label: AsynchronyType) => void;
  reset: () => void;
}

const RECORDING_DURATION = 10; // seconds

export function useAsynchronyDetection(): UseAsynchronyDetectionReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [status, setStatus] = useState<RecordingStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AsynchronyAIResult | null>(null);

  const stopCamera = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('error');
      setError('Tu navegador no soporta acceso a la cámara');
      return;
    }

    setStatus('requesting');
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setStatus('ready');
    } catch (err) {
      const error = err as Error;
      setStatus('error');

      if (error.name === 'NotAllowedError') {
        setError('Permiso de cámara denegado.');
      } else if (error.name === 'NotFoundError') {
        setError('No se encontró ninguna cámara.');
      } else {
        setError('Error al acceder a la cámara: ' + error.message);
      }
    }
  }, []);

  const startRecording = useCallback(() => {
    if (status !== 'ready') return;

    setStatus('recording');
    setProgress(0);

    let elapsed = 0;
    timerRef.current = setInterval(() => {
      elapsed += 0.1;
      const newProgress = Math.min(elapsed / RECORDING_DURATION * 100, 100);
      setProgress(newProgress);

      if (elapsed >= RECORDING_DURATION) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }

        // Start "analyzing" phase
        setStatus('analyzing');

        // Simulate AI processing time (2 seconds)
        setTimeout(() => {
          const mockResult = generateMockAsynchronyResult();
          setResult(mockResult);
          setStatus('complete');
        }, 2000);
      }
    }, 100);
  }, [status]);

  const confirmLabel = useCallback(
    (label: AsynchronyType) => {
      if (result) {
        setResult({
          ...result,
          user_confirmed_label: label
        });
      }
    },
    [result]
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setResult(null);
    setError(null);
    stopCamera();
  }, [stopCamera]);

  return {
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
  };
}