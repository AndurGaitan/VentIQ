import React from 'react';
import { X, BookOpen, Stethoscope, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClinicalConcept } from '../data/clinicalConcepts';
interface ExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  concept: ClinicalConcept | null;
}
export function ExplanationModal({
  isOpen,
  onClose,
  concept
}: ExplanationModalProps) {
  if (!concept) return null;
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" />


          {/* Drawer */}
          <motion.div
          initial={{
            y: '100%'
          }}
          animate={{
            y: 0
          }}
          exit={{
            y: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 300
          }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[85vh] overflow-y-auto w-full max-w-md mx-auto">

            <div className="sticky top-0 bg-white/90 backdrop-blur-md p-4 border-b border-slate-100 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-slate-900 truncate pr-4">
                {concept.title}
              </h2>
              <button
              onClick={onClose}
              className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors">

                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6 pb-10">
              {/* Definition */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-wider">
                  <BookOpen size={16} />
                  <h3>Definición</h3>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {concept.definition}
                </p>
              </div>

              {/* Clinical Use */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider">
                  <Stethoscope size={16} />
                  <h3>Uso Clínico</h3>
                </div>
                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                  <p className="text-slate-700 leading-relaxed">
                    {concept.clinicalUse}
                  </p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="flex gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100 mt-8">
                <AlertTriangle
                className="text-amber-600 flex-shrink-0"
                size={20} />

                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Nota Educativa:</strong> Esta información es para
                  fines de aprendizaje. Siempre valide las decisiones con los
                  protocolos de su institución y el juicio clínico profesional.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}