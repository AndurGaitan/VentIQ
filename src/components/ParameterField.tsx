import React, { useState } from 'react';
import { Check, Edit2 } from 'lucide-react';
interface ParameterFieldProps {
  label: string;
  value: string | number;
  unit?: string;
  confidence: 'Alta' | 'Media' | 'Baja';
  onChange: (value: string) => void;
  onConfirm: () => void;
  isConfirmed: boolean;
}
export function ParameterField({
  label,
  value,
  unit,
  confidence,
  onChange,
  onConfirm,
  isConfirmed
}: ParameterFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const confidenceColors = {
    Alta: 'bg-green-100 text-green-700',
    Media: 'bg-amber-100 text-amber-700',
    Baja: 'bg-red-100 text-red-700'
  };
  return (
    <div
      className={`p-4 rounded-lg border transition-all ${isConfirmed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200 shadow-sm'}`}>

      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${confidenceColors[confidence]}`}>

          {confidence}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={isConfirmed && !isEditing}
            className={`w-full text-2xl font-bold bg-transparent border-b-2 focus:outline-none focus:border-slate-900 transition-colors ${isConfirmed && !isEditing ? 'border-transparent text-slate-700' : 'border-slate-200 text-slate-900'}`} />

          {unit &&
          <span className="absolute right-0 bottom-2 text-sm text-slate-400 font-medium pointer-events-none">
              {unit}
            </span>
          }
        </div>

        {isConfirmed ?
        <button
          onClick={() => {
            // Toggle edit mode if already confirmed, effectively unconfirming temporarily
            if (!isEditing) {
              setIsEditing(true);
              // Note: In a real app we might want to pass an onUnconfirm prop
            } else {
              setIsEditing(false);
            }
          }}
          className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Editar valor">

            <Edit2 size={20} />
          </button> :

        <button
          onClick={onConfirm}
          className="p-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors shadow-sm"
          aria-label="Confirmar valor">

            <Check size={20} />
          </button>
        }
      </div>
    </div>);

}