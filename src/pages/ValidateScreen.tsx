import React, { useState } from 'react';
import {
  ArrowRight,
  AlertCircle,
  Image,
  ChevronDown,
  ChevronUp } from
'lucide-react';
import { Button } from '../components/Button';
import { ParameterField } from '../components/ParameterField';
import { VentilatorParameters } from '../data/alertRules';
import { motion, AnimatePresence } from 'framer-motion';
interface ValidateScreenProps {
  parameters: VentilatorParameters;
  onUpdate: (key: keyof VentilatorParameters, value: string | number) => void;
  onConfirm: () => void;
  capturedImage?: string | null;
}
export function ValidateScreen({
  parameters,
  onUpdate,
  onConfirm,
  capturedImage
}: ValidateScreenProps) {
  const [confirmedFields, setConfirmedFields] = useState<
    Record<string, boolean>>(
    {});
  const [showImage, setShowImage] = useState(true);
  const fields = [
  {
    key: 'mode',
    label: 'Modo Ventilatorio',
    unit: '',
    confidence: 'Alta' as const
  },
  {
    key: 'fio2',
    label: 'FiO₂',
    unit: '%',
    confidence: 'Alta' as const
  },
  {
    key: 'peep',
    label: 'PEEP',
    unit: 'cmH₂O',
    confidence: 'Media' as const
  },
  {
    key: 'ppeak',
    label: 'Ppeak',
    unit: 'cmH₂O',
    confidence: 'Alta' as const
  },
  {
    key: 'spo2',
    label: 'SpO₂',
    unit: '%',
    confidence: 'Baja' as const
  }];

  const handleConfirmField = (key: string) => {
    setConfirmedFields((prev) => ({
      ...prev,
      [key]: true
    }));
  };
  const allConfirmed = fields.every((f) => confirmedFields[f.key]);
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-200 px-6 py-6 sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Validación</h1>
        <p className="text-sm text-slate-500">Confirma los datos detectados</p>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-4">
        {/* Captured Image Preview */}
        {capturedImage &&
        <motion.div
          initial={{
            opacity: 0,
            y: -10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">

            <button
            onClick={() => setShowImage(!showImage)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors">

              <div className="flex items-center gap-2 text-slate-700">
                <Image size={18} className="text-slate-400" />
                <span className="text-sm font-medium">Imagen capturada</span>
              </div>
              {showImage ?
            <ChevronUp size={18} className="text-slate-400" /> :

            <ChevronDown size={18} className="text-slate-400" />
            }
            </button>

            <AnimatePresence>
              {showImage &&
            <motion.div
              initial={{
                height: 0,
                opacity: 0
              }}
              animate={{
                height: 'auto',
                opacity: 1
              }}
              exit={{
                height: 0,
                opacity: 0
              }}
              transition={{
                duration: 0.2
              }}
              className="overflow-hidden">

                  <div className="p-3 pt-0">
                    <img
                  src={capturedImage}
                  alt="Monitor del respirador capturado"
                  className="w-full h-40 object-cover rounded-lg bg-slate-100" />

                  </div>
                </motion.div>
            }
            </AnimatePresence>
          </motion.div>
        }

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-3">
          <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
          <p className="text-sm text-blue-800">
            Revisá cada valor cuidadosamente. La precisión del análisis depende
            de estos datos.
          </p>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) =>
          <motion.div
            key={field.key}
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.1
            }}>

              <ParameterField
              label={field.label}
              value={parameters[field.key as keyof VentilatorParameters]}
              unit={field.unit}
              confidence={field.confidence}
              onChange={(val) =>
              onUpdate(field.key as keyof VentilatorParameters, val)
              }
              onConfirm={() => handleConfirmField(field.key)}
              isConfirmed={!!confirmedFields[field.key]} />

            </motion.div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-20">
        <div className="max-w-md mx-auto">
          <Button
            onClick={onConfirm}
            disabled={!allConfirmed}
            fullWidth
            size="lg"
            className="shadow-lg">

            Confirmar y Analizar
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>);

}