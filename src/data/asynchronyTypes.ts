// Asynchrony Detection Data Contract
// This follows the exact structure required for future AI integration

export type AsynchronyType =
'INEFFECTIVE_EFFORT' |
'DOUBLE_TRIGGER' |
'AUTO_TRIGGER' |
'REVERSE_TRIGGER' |
'FLOW_STARVATION' |
'DELAYED_CYCLING' |
'PREMATURE_CYCLING';

export interface AsynchronyAIResult {
  top_label: AsynchronyType | null;
  probs_by_type: Record<AsynchronyType, number>;
  model_version: string;
  user_confirmed_label: AsynchronyType | null;
  timestamp: string;
  video_duration_seconds: number;
}

export interface AsynchronyTypeInfo {
  id: AsynchronyType;
  name: string;
  nameEs: string;
  description: string;
  clinicalImplication: string;
}

// Educational content for each asynchrony type
export const asynchronyTypeInfo: Record<AsynchronyType, AsynchronyTypeInfo> = {
  INEFFECTIVE_EFFORT: {
    id: 'INEFFECTIVE_EFFORT',
    name: 'Ineffective Effort',
    nameEs: 'Esfuerzo Inefectivo',
    description:
    'El paciente realiza un esfuerzo inspiratorio que no logra disparar el ventilador.',
    clinicalImplication:
    'Puede indicar PEEP insuficiente, trigger muy alto, o debilidad muscular. Aumenta el trabajo respiratorio y puede prolongar el weaning.'
  },
  DOUBLE_TRIGGER: {
    id: 'DOUBLE_TRIGGER',
    name: 'Double Triggering',
    nameEs: 'Doble Disparo',
    description:
    'Dos ciclos del ventilador son disparados por un solo esfuerzo del paciente.',
    clinicalImplication:
    'Frecuentemente causado por tiempo inspiratorio corto o volumen corriente bajo. Puede causar sobredistensión y VILI.'
  },
  AUTO_TRIGGER: {
    id: 'AUTO_TRIGGER',
    name: 'Auto-triggering',
    nameEs: 'Auto-disparo',
    description: 'El ventilador inicia un ciclo sin esfuerzo del paciente.',
    clinicalImplication:
    'Puede ser causado por trigger muy sensible, fugas, oscilaciones cardíacas o agua en el circuito.'
  },
  REVERSE_TRIGGER: {
    id: 'REVERSE_TRIGGER',
    name: 'Reverse Triggering',
    nameEs: 'Disparo Reverso',
    description:
    'La insuflación mecánica provoca una contracción diafragmática refleja.',
    clinicalImplication:
    'Común en pacientes sedados. Puede causar breath stacking y aumento de presiones.'
  },
  FLOW_STARVATION: {
    id: 'FLOW_STARVATION',
    name: 'Flow Starvation',
    nameEs: 'Flujo Insuficiente',
    description:
    'El flujo entregado por el ventilador es menor al demandado por el paciente.',
    clinicalImplication:
    'Aumenta el trabajo respiratorio. Considerar aumentar flujo o cambiar a modo presión.'
  },
  DELAYED_CYCLING: {
    id: 'DELAYED_CYCLING',
    name: 'Delayed Cycling',
    nameEs: 'Ciclado Tardío',
    description:
    'El ventilador continúa la inspiración después de que el paciente inicia la espiración.',
    clinicalImplication:
    'Causa espiración activa contra el ventilador. Ajustar criterio de ciclado o tiempo inspiratorio.'
  },
  PREMATURE_CYCLING: {
    id: 'PREMATURE_CYCLING',
    name: 'Premature Cycling',
    nameEs: 'Ciclado Prematuro',
    description:
    'El ventilador termina la inspiración antes de que el paciente complete su esfuerzo.',
    clinicalImplication:
    'Puede causar doble disparo. Aumentar tiempo inspiratorio o ajustar sensibilidad de ciclado.'
  }
};

// Mock function to simulate AI analysis (DEMO/STUB)
export function generateMockAsynchronyResult(): AsynchronyAIResult {
  // Simulated probabilities - in real implementation this would come from ML model
  const mockProbs: Record<AsynchronyType, number> = {
    INEFFECTIVE_EFFORT: 0.72,
    DOUBLE_TRIGGER: 0.41,
    AUTO_TRIGGER: 0.22,
    REVERSE_TRIGGER: 0.15,
    FLOW_STARVATION: 0.08,
    DELAYED_CYCLING: 0.05,
    PREMATURE_CYCLING: 0.03
  };

  // Find top label
  const topLabel = Object.entries(mockProbs).reduce((a, b) =>
  a[1] > b[1] ? a : b
  )[0] as AsynchronyType;

  return {
    top_label: topLabel,
    probs_by_type: mockProbs,
    model_version: 'ventiq-asynchrony-v0.1-demo',
    user_confirmed_label: null,
    timestamp: new Date().toISOString(),
    video_duration_seconds: 10
  };
}