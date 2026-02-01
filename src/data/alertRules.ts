export type Severity = 'critical' | 'moderate' | 'informative';

export interface Alert {
  id: string;
  severity: Severity;
  title: string;
  triggerValues: string;
  conceptId: string; // Links to clinicalConcepts
}

export interface VentilatorParameters {
  mode: string;
  fio2: number;
  peep: number;
  ppeak: number;
  spo2: number;
  vt?: number; // Tidal volume
}

// Mock function to generate alerts based on parameters
// In a real app, this would be a complex rule engine
export function generateAlerts(params: VentilatorParameters): Alert[] {
  const alerts: Alert[] = [];

  // Critical: Hypoxemia with high FiO2
  if (params.spo2 < 94 && params.fio2 >= 50) {
    alerts.push({
      id: 'crit_hypoxemia',
      severity: 'critical',
      title: 'Hipoxemia con FiO₂ elevada',
      triggerValues: `SpO₂ ${params.spo2}% con FiO₂ ${params.fio2}%`,
      conceptId: 'hipoxemia'
    });
  }

  // Critical: High Peak Pressure
  if (params.ppeak > 30) {
    alerts.push({
      id: 'crit_ppeak',
      severity: 'critical',
      title: 'Presión Pico Elevada',
      triggerValues: `Ppeak ${params.ppeak} cmH₂O (>30)`,
      conceptId: 'ppeak'
    });
  }

  // Moderate: High PEEP
  if (params.peep > 10) {
    alerts.push({
      id: 'mod_peep',
      severity: 'moderate',
      title: 'PEEP Elevada',
      triggerValues: `PEEP ${params.peep} cmH₂O`,
      conceptId: 'peep'
    });
  }

  // Moderate: High FiO2 alone
  if (params.fio2 > 60 && params.spo2 >= 94) {
    alerts.push({
      id: 'mod_fio2',
      severity: 'moderate',
      title: 'FiO₂ Elevada',
      triggerValues: `FiO₂ ${params.fio2}%`,
      conceptId: 'fio2'
    });
  }

  // Informative: Protective Ventilation (Mock logic)
  alerts.push({
    id: 'info_prot',
    severity: 'informative',
    title: 'Ventilación protectora activa',
    triggerValues: 'Parámetros dentro de rango seguro',
    conceptId: 'vent_protection'
  });

  return alerts;
}