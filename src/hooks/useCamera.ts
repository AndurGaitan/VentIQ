import { useState, useEffect, useRef, useCallback } from 'react';

export type CameraStatus =
'idle' |
'requesting' |
'active' |
'denied' |
'error' |
'unsupported';

interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement>;
  status: CameraStatus;
  error: string | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureFrame: () => string | null;
}

export function useCamera(): UseCameraReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStatus('idle');
  }, []);

  const startCamera = useCallback(async () => {
    // Check if getUserMedia is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('unsupported');
      setError('Tu navegador no soporta acceso a la cámara');
      return;
    }

    setStatus('requesting');
    setError(null);

    try {
      // Request camera with preference for back camera (environment) on mobile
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

      setStatus('active');
    } catch (err) {
      const error = err as Error;

      if (
      error.name === 'NotAllowedError' ||
      error.name === 'PermissionDeniedError')
      {
        setStatus('denied');
        setError(
          'Permiso de cámara denegado. Por favor, habilita el acceso en la configuración de tu navegador.'
        );
      } else if (
      error.name === 'NotFoundError' ||
      error.name === 'DevicesNotFoundError')
      {
        setStatus('error');
        setError('No se encontró ninguna cámara en este dispositivo.');
      } else if (
      error.name === 'NotReadableError' ||
      error.name === 'TrackStartError')
      {
        setStatus('error');
        setError('La cámara está siendo usada por otra aplicación.');
      } else {
        setStatus('error');
        setError('Error al acceder a la cámara: ' + error.message);
      }
    }
  }, []);

  // Capture current frame as base64 image
  const captureFrame = useCallback((): string | null => {
    if (!videoRef.current || status !== 'active') return null;

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.drawImage(video, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.8);
  }, [status]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    videoRef,
    status,
    error,
    startCamera,
    stopCamera,
    captureFrame
  };
}