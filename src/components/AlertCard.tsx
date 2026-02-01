import React from 'react';
import { AlertTriangle, Info, AlertCircle, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Alert } from '../data/alertRules';
interface AlertCardProps {
  alert: Alert;
  onExplain: (conceptId: string) => void;
}
export function AlertCard({ alert, onExplain }: AlertCardProps) {
  const styles = {
    critical: {
      border: 'border-red-200',
      bg: 'bg-red-50',
      icon: <AlertCircle className="text-red-600" size={24} />,
      title: 'text-red-900',
      text: 'text-red-700',
      button: 'text-red-700 hover:bg-red-100'
    },
    moderate: {
      border: 'border-amber-200',
      bg: 'bg-amber-50',
      icon: <AlertTriangle className="text-amber-600" size={24} />,
      title: 'text-amber-900',
      text: 'text-amber-700',
      button: 'text-amber-700 hover:bg-amber-100'
    },
    informative: {
      border: 'border-emerald-200',
      bg: 'bg-emerald-50',
      icon: <Info className="text-emerald-600" size={24} />,
      title: 'text-emerald-900',
      text: 'text-emerald-700',
      button: 'text-emerald-700 hover:bg-emerald-100'
    }
  };
  const style = styles[alert.severity];
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className={`relative overflow-hidden rounded-xl border ${style.border} ${style.bg} p-5 shadow-sm`}>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">{style.icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-base font-bold ${style.title} mb-1`}>
            {alert.title}
          </h3>
          <p className={`text-sm ${style.text} mb-3`}>{alert.triggerValues}</p>

          <button
            onClick={() => onExplain(alert.conceptId)}
            className={`inline-flex items-center text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-md transition-colors ${style.button}`}>

            ¿Qué significa?
            <ChevronRight size={14} className="ml-1" />
          </button>
        </div>
      </div>
    </motion.div>);

}