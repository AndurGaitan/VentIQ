import React, { useState } from 'react';
import { Copy, Check, ArrowLeft, Clock, History, Brain } from 'lucide-react';
import { Button } from '../components/Button';
import { VentilatorParameters, Alert } from '../data/alertRules';
import { HandoffEntry } from '../hooks/useVentilatorData';
import { AsynchronyAIResult, asynchronyTypeInfo } from '../data/asynchronyTypes';
interface HandoffScreenProps {
  parameters: VentilatorParameters;
  alerts: Alert[];
  asynchronyResult: AsynchronyAIResult | null;
  history: HandoffEntry[];
  onSave: (entry: any) => void;
  onBack: () => void;
  onNewScan: () => void;
}
export function HandoffScreen({
  parameters,
  alerts,
  asynchronyResult,
  history,
  onSave,
  onBack,
  onNewScan
}: HandoffScreenProps) {
  const [decisions, setDecisions] = useState('');
  const [procedures, setProcedures] = useState('');
  const [observations, setObservations] = useState('');
  const [pending, setPending] = useState('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const generateReportText = () => {
    const timestamp = new Date().toLocaleString();
    const paramsText = `Modo: ${parameters.mode} | FiO2: ${parameters.fio2}% | PEEP: ${parameters.peep} | Ppeak: ${parameters.ppeak} | SpO2: ${parameters.spo2}%`;
    const alertsText = alerts.
    map(
      (a) => `- [${a.severity.toUpperCase()}] ${a.title}: ${a.triggerValues}`
    ).
    join('\n');
    let asyncText = 'No evaluado';
    if (asynchronyResult) {
      const confirmedLabel = asynchronyResult.user_confirmed_label;
      const topLabel = asynchronyResult.top_label;
      if (confirmedLabel) {
        const info = asynchronyTypeInfo[confirmedLabel];
        asyncText = `${info.nameEs} (${info.name}) - CONFIRMADO`;
      } else if (topLabel) {
        const info = asynchronyTypeInfo[topLabel];
        const prob = Math.round(
          (asynchronyResult.probs_by_type[topLabel] || 0) * 100
        );
        asyncText = `${info.nameEs} (${info.name}) - Sugerido ${prob}% - SIN CONFIRMAR`;
      }
    }
    return `
REPORTE VENTIQ - ${timestamp}
--------------------------------
PARÁMETROS:
${paramsText}

ALERTAS ACTIVAS:
${alertsText || 'Sin alertas activas'}

ASINCRONÍAS (IA Beta):
${asyncText}

DECISIONES:
${decisions || '-'}

PRESTACIONES:
${procedures || '-'}

OBSERVACIONES:
${observations || '-'}

PENDIENTES:
${pending || '-'}
--------------------------------
`.trim();
  };
  const handleCopy = () => {
    navigator.clipboard.writeText(generateReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleSave = () => {
    onSave({
      decisions,
      procedures,
      observations,
      pending
    });
    setSaved(true);
  };
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-200 px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-900">

          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900">Pase de Guardia</h1>
          <p className="text-xs text-slate-500">
            Generación de reporte estructurado
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Auto-generated Summary */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-slate-400 mb-3 text-xs font-medium uppercase tracking-wider">
            <Clock size={14} />
            <span>Resumen Automático</span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm mb-4">
            <div>
              <span className="text-slate-500 block text-xs">Modo</span>
              <span className="font-medium text-slate-900">
                {parameters.mode}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">FiO₂</span>
              <span className="font-medium text-slate-900">
                {parameters.fio2}%
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">PEEP</span>
              <span className="font-medium text-slate-900">
                {parameters.peep}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">Ppeak</span>
              <span className="font-medium text-slate-900">
                {parameters.ppeak}
              </span>
            </div>
          </div>

          {alerts.length > 0 &&
          <div className="border-t border-slate-100 pt-3">
              <span className="text-slate-500 block text-xs mb-2">
                Alertas Activas
              </span>
              <div className="space-y-1">
                {alerts.map((alert) =>
              <div
                key={alert.id}
                className="flex items-center gap-2 text-xs">

                    <span
                  className={`w-2 h-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'moderate' ? 'bg-amber-500' : 'bg-emerald-500'}`} />

                    <span className="text-slate-700 truncate">
                      {alert.title}
                    </span>
                  </div>
              )}
              </div>
            </div>
          }
        </div>

        {/* Asynchrony Result Summary */}
        {asynchronyResult &&
        <div className="bg-gradient-to-br from-violet-50 to-indigo-50 p-4 rounded-xl border border-violet-200">
            <div className="flex items-center gap-2 text-violet-600 mb-3 text-xs font-medium uppercase tracking-wider">
              <Brain size={14} />
              <span>Asincronías (IA Beta)</span>
            </div>

            {asynchronyResult.user_confirmed_label ?
          <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <div>
                  <p className="font-medium text-slate-900">
                    {
                asynchronyTypeInfo[asynchronyResult.user_confirmed_label].
                nameEs
                }
                  </p>
                  <p className="text-xs text-slate-500">
                    Confirmado por el usuario
                  </p>
                </div>
              </div> :
          asynchronyResult.top_label ?
          <div>
                <p className="font-medium text-slate-900">
                  {asynchronyTypeInfo[asynchronyResult.top_label].nameEs}
                </p>
                <p className="text-xs text-amber-600">
                  Sugerido (
                  {Math.round(
                (asynchronyResult.probs_by_type[
                asynchronyResult.top_label] ||
                0) * 100
              )}
                  %) - Sin confirmar
                </p>
              </div> :

          <p className="text-sm text-slate-600">
                Sin hallazgos significativos
              </p>
          }
          </div>
        }

        {/* Editable Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Decisiones Tomadas
            </label>
            <textarea
              value={decisions}
              onChange={(e) => setDecisions(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-transparent min-h-[80px] text-sm"
              placeholder="Ej: Se aumentó PEEP por desaturación..." />

          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Prestaciones Realizadas
            </label>
            <textarea
              value={procedures}
              onChange={(e) => setProcedures(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-transparent min-h-[80px] text-sm"
              placeholder="Ej: Aspiración de secreciones, KTR..." />

          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Observaciones
            </label>
            <textarea
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-transparent min-h-[80px] text-sm"
              placeholder="Notas adicionales..." />

          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Pendientes
            </label>
            <textarea
              value={pending}
              onChange={(e) => setPending(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-900 focus:border-transparent min-h-[80px] text-sm"
              placeholder="Ej: Control de gases en 1 hora..." />

          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            onClick={handleCopy}
            variant="outline"
            fullWidth
            className={
            copied ? 'bg-green-50 text-green-700 border-green-200' : ''
            }>

            {copied ?
            <Check size={16} className="mr-2" /> :

            <Copy size={16} className="mr-2" />
            }
            {copied ? 'Copiado' : 'Copiar'}
          </Button>

          {!saved ?
          <Button onClick={handleSave} fullWidth>
              Guardar Registro
            </Button> :

          <Button onClick={onNewScan} fullWidth variant="secondary">
              Nuevo Escaneo
            </Button>
          }
        </div>

        {/* History Preview */}
        {history.length > 0 &&
        <div className="pt-8 border-t border-slate-200">
            <div className="flex items-center gap-2 text-slate-400 mb-4 text-xs font-medium uppercase tracking-wider">
              <History size={14} />
              <span>Historial Reciente</span>
            </div>
            <div className="space-y-3">
              {history.map((entry) =>
            <div
              key={entry.id}
              className="bg-white p-3 rounded-lg border border-slate-100 text-sm">

                  <div className="flex justify-between text-slate-500 text-xs mb-1">
                    <span>{entry.timestamp}</span>
                    <span>{entry.alerts.length} alertas</span>
                  </div>
                  <p className="text-slate-700 line-clamp-2">
                    {entry.decisions || 'Sin decisiones registradas'}
                  </p>
                  {entry.asynchronyResult?.user_confirmed_label &&
              <div className="flex items-center gap-1 mt-1 text-xs text-violet-600">
                      <Brain size={12} />
                      <span>
                        {
                  asynchronyTypeInfo[
                  entry.asynchronyResult.user_confirmed_label].
                  nameEs
                  }
                      </span>
                    </div>
              }
                </div>
            )}
            </div>
          </div>
        }
      </div>
    </div>);

}