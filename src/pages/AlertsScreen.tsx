import React, { useState } from 'react';
import { FileText, ArrowLeft, Brain } from 'lucide-react';
import { Button } from '../components/Button';
import { AlertCard } from '../components/AlertCard';
import { ExplanationModal } from '../components/ExplanationModal';
import { Alert } from '../data/alertRules';
import { clinicalConcepts } from '../data/clinicalConcepts';
interface AlertsScreenProps {
  alerts: Alert[];
  onHandoff: () => void;
  onAsynchrony: () => void;
  onBack: () => void;
}
export function AlertsScreen({
  alerts,
  onHandoff,
  onAsynchrony,
  onBack
}: AlertsScreenProps) {
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(
    null
  );
  const handleExplain = (conceptId: string) => {
    setSelectedConceptId(conceptId);
  };
  const closeExplanation = () => {
    setSelectedConceptId(null);
  };
  // Group alerts by severity for better visual hierarchy
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical');
  const moderateAlerts = alerts.filter((a) => a.severity === 'moderate');
  const infoAlerts = alerts.filter((a) => a.severity === 'informative');
  return (
    <div className="min-h-screen bg-slate-50 pb-40">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-900">

          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Soporte a la Decisión
          </h1>
          <p className="text-xs text-slate-500">
            Análisis basado en reglas clínicas
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Critical Alerts Section */}
        {criticalAlerts.length > 0 &&
        <div className="space-y-3">
            <h2 className="text-xs font-bold text-red-600 uppercase tracking-wider px-1">
              Atención Inmediata
            </h2>
            {criticalAlerts.map((alert) =>
          <AlertCard
            key={alert.id}
            alert={alert}
            onExplain={handleExplain} />

          )}
          </div>
        }

        {/* Moderate Alerts Section */}
        {moderateAlerts.length > 0 &&
        <div className="space-y-3">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-wider px-1">
              Precaución
            </h2>
            {moderateAlerts.map((alert) =>
          <AlertCard
            key={alert.id}
            alert={alert}
            onExplain={handleExplain} />

          )}
          </div>
        }

        {/* Informative Alerts Section */}
        {infoAlerts.length > 0 &&
        <div className="space-y-3">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-wider px-1">
              Estado General
            </h2>
            {infoAlerts.map((alert) =>
          <AlertCard
            key={alert.id}
            alert={alert}
            onExplain={handleExplain} />

          )}
          </div>
        }

        {/* Empty State */}
        {alerts.length === 0 &&
        <div className="text-center py-12 px-6">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="text-slate-400" />
            </div>
            <h3 className="text-slate-900 font-medium mb-1">
              Sin alertas detectadas
            </h3>
            <p className="text-slate-500 text-sm">
              Los parámetros parecen estar dentro de rangos normales.
            </p>
          </div>
        }

        {/* Asynchrony Module CTA */}
        <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-xl border border-violet-200 p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-violet-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                Detección de Asincronías
                <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-violet-200 text-violet-700 rounded">
                  BETA
                </span>
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-3">
                Analiza un video de las curvas para detectar patrones de
                asincronía paciente-ventilador.
              </p>
              <Button
                onClick={onAsynchrony}
                size="sm"
                className="bg-violet-600 hover:bg-violet-700 focus:ring-violet-600">

                <Brain className="w-4 h-4 mr-2" />
                Iniciar Análisis
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-20">
        <div className="max-w-md mx-auto">
          <Button
            onClick={onHandoff}
            fullWidth
            variant="secondary"
            className="border border-slate-200">

            <FileText className="mr-2 w-4 h-4" />
            Agregar al pase de guardia
          </Button>
        </div>
      </div>

      {/* Explanation Drawer */}
      <ExplanationModal
        isOpen={!!selectedConceptId}
        onClose={closeExplanation}
        concept={selectedConceptId ? clinicalConcepts[selectedConceptId] : null} />

    </div>);

}