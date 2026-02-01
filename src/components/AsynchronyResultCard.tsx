import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Edit2 } from
'lucide-react';
import {
  AsynchronyAIResult,
  AsynchronyType,
  asynchronyTypeInfo } from
'../data/asynchronyTypes';
interface AsynchronyResultCardProps {
  result: AsynchronyAIResult;
  onConfirmLabel: (label: AsynchronyType) => void;
}
export function AsynchronyResultCard({
  result,
  onConfirmLabel
}: AsynchronyResultCardProps) {
  const [showAllTypes, setShowAllTypes] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const topInfo = result.top_label ? asynchronyTypeInfo[result.top_label] : null;
  const confirmedInfo = result.user_confirmed_label ?
  asynchronyTypeInfo[result.user_confirmed_label] :
  null;
  // Sort probabilities by value descending
  const sortedProbs = Object.entries(result.probs_by_type).
  sort(([, a], [, b]) => b - a).
  slice(0, showAllTypes ? undefined : 3);
  const handleSelectLabel = (label: AsynchronyType) => {
    onConfirmLabel(label);
    setIsEditing(false);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl border border-violet-200 overflow-hidden">

      {/* Header */}
      <div className="px-5 py-4 border-b border-violet-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
          <Brain className="w-5 h-5 text-violet-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            Asynchrony Check
            <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-violet-200 text-violet-700 rounded">
              BETA
            </span>
          </h3>
          <p className="text-xs text-slate-500">{result.model_version}</p>
        </div>
      </div>

      {/* Main Result */}
      <div className="p-5">
        {/* Top Finding */}
        {topInfo &&
        <div className="mb-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">
              Hallazgo Principal
            </p>
            <div className="bg-white rounded-xl p-4 border border-violet-100 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-bold text-lg text-slate-900">
                    {topInfo.nameEs}
                  </p>
                  <p className="text-sm text-slate-500">{topInfo.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-violet-600">
                    {Math.round(
                    (result.probs_by_type[result.top_label!] || 0) * 100
                  )}
                    %
                  </p>
                  <p className="text-xs text-slate-400">probabilidad</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3 pt-3 border-t border-slate-100">
                {topInfo.description}
              </p>
            </div>
          </div>
        }

        {/* Other Probabilities */}
        <div className="mb-4">
          <button
            onClick={() => setShowAllTypes(!showAllTypes)}
            className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wider mb-2 hover:text-slate-700">

            Otros Patrones Detectados
            {showAllTypes ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          <div className="space-y-2">
            {sortedProbs.map(([type, prob]) => {
              if (type === result.top_label) return null;
              const info = asynchronyTypeInfo[type as AsynchronyType];
              const percentage = Math.round(prob * 100);
              return (
                <motion.div
                  key={type}
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 1
                  }}
                  className="flex items-center gap-3 bg-white/60 rounded-lg p-2 px-3">

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700 truncate">
                      {info.nameEs}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-violet-400 rounded-full"
                        style={{
                          width: `${percentage}%`
                        }} />

                    </div>
                    <span className="text-xs font-medium text-slate-500 w-8 text-right">
                      {percentage}%
                    </span>
                  </div>
                </motion.div>);

            })}
          </div>
        </div>

        {/* User Confirmation */}
        <div className="border-t border-violet-100 pt-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">
            Confirmación Clínica
          </p>

          {!isEditing && result.user_confirmed_label ?
          <div className="flex items-center justify-between bg-emerald-50 rounded-lg p-3 border border-emerald-200">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-800">
                  Confirmado: {confirmedInfo?.nameEs}
                </span>
              </div>
              <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 text-emerald-600 hover:bg-emerald-100 rounded-md transition-colors">

                <Edit2 size={14} />
              </button>
            </div> :

          <div className="space-y-2">
              <p className="text-xs text-slate-600 mb-2">
                {isEditing ?
              'Selecciona el diagnóstico correcto:' :
              '¿Es correcto el hallazgo sugerido?'}
              </p>

              {!isEditing ?
            <div className="flex gap-2">
                  <button
                onClick={() =>
                result.top_label && handleSelectLabel(result.top_label)
                }
                className="flex-1 py-2 px-3 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">

                    <Check size={16} />
                    Confirmar
                  </button>
                  <button
                onClick={() => setIsEditing(true)}
                className="flex-1 py-2 px-3 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors">

                    Corregir
                  </button>
                </div> :

            <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto">
                  {Object.values(asynchronyTypeInfo).map((info) =>
              <button
                key={info.id}
                onClick={() => handleSelectLabel(info.id)}
                className={`text-left p-2 px-3 rounded-lg text-sm transition-colors ${result.user_confirmed_label === info.id ? 'bg-violet-100 border-violet-300 border' : 'bg-white border border-slate-200 hover:border-violet-300'}`}>

                      <span className="font-medium text-slate-800">
                        {info.nameEs}
                      </span>
                      <span className="text-slate-400 ml-1">({info.name})</span>
                    </button>
              )}
                  <button
                onClick={() => setIsEditing(false)}
                className="text-sm text-slate-500 py-2 hover:text-slate-700">

                    Cancelar
                  </button>
                </div>
            }
            </div>
          }
        </div>
      </div>

      {/* Disclaimer */}
      <div className="px-5 pb-5">
        <div className="flex gap-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800">
            <strong>Resultado sugerente.</strong> Requiere confirmación clínica.
            Este módulo es experimental y no debe usarse como único criterio
            diagnóstico.
          </p>
        </div>
      </div>
    </motion.div>);

}