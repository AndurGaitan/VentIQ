export interface ClinicalConcept {
  id: string;
  title: string;
  definition: string;
  clinicalUse: string;
}

export const clinicalConcepts: Record<string, ClinicalConcept> = {
  vent_protection: {
    id: 'vent_protection',
    title: 'Ventilación Protectora',
    definition:
    'Estrategia ventilatoria que busca minimizar la lesión pulmonar inducida por el ventilador (VILI) utilizando volúmenes corrientes bajos (4-8 ml/kg de peso ideal) y presiones limitadas.',
    clinicalUse:
    'Fundamental en SDRA y pacientes con riesgo de lesión pulmonar para mejorar la supervivencia y reducir complicaciones.'
  },
  peep: {
    id: 'peep',
    title: 'PEEP (Positive End-Expiratory Pressure)',
    definition:
    'Presión positiva mantenida en la vía aérea al final de la espiración.',
    clinicalUse:
    'Se utiliza para reclutar alvéolos colapsados, mejorar la oxigenación y prevenir el atelectrauma. Valores elevados pueden comprometer la hemodinamia.'
  },
  driving_pressure: {
    id: 'driving_pressure',
    title: 'Driving Pressure (Presión de Conducción)',
    definition:
    'Diferencia entre la presión meseta (Pplateau) y la PEEP. Representa la distensión cíclica del parénquima pulmonar.',
    clinicalUse:
    'Predictor fuerte de mortalidad en SDRA. Se recomienda mantenerla por debajo de 15 cmH₂O.'
  },
  mechanical_power: {
    id: 'mechanical_power',
    title: 'Mechanical Power',
    definition:
    'La cantidad de energía transferida por el ventilador mecánico al sistema respiratorio por unidad de tiempo.',
    clinicalUse:
    'Integra volumen, presión y frecuencia. Un exceso de energía puede causar VILI. Se sugiere mantener < 17 J/min.'
  },
  vili: {
    id: 'vili',
    title: 'VILI (Ventilator-Induced Lung Injury)',
    definition:
    'Lesión pulmonar aguda causada o exacerbada por la ventilación mecánica.',
    clinicalUse:
    'Se previene mediante estrategias de ventilación protectora, limitando volúmenes y presiones.'
  },
  hipoxemia: {
    id: 'hipoxemia',
    title: 'Hipoxemia',
    definition:
    'Nivel anormalmente bajo de oxígeno en la sangre (SpO₂ < 90-94% dependiendo del contexto).',
    clinicalUse:
    'Requiere evaluación inmediata de la FiO₂, PEEP y causa subyacente (shunt, desequilibrio V/Q, etc.).'
  },
  fio2: {
    id: 'fio2',
    title: 'FiO₂ (Fracción Inspirada de Oxígeno)',
    definition:
    'Concentración de oxígeno en la mezcla de gas suministrada al paciente.',
    clinicalUse:
    'Se ajusta para mantener SpO₂ objetivo. El uso prolongado de FiO₂ > 60% puede causar toxicidad por oxígeno.'
  },
  ppeak: {
    id: 'ppeak',
    title: 'Ppeak (Presión Pico)',
    definition:
    'La presión máxima alcanzada en la vía aérea durante la inspiración.',
    clinicalUse:
    'Refleja la resistencia de la vía aérea y la distensibilidad. Valores > 30-35 cmH₂O aumentan riesgo de barotrauma.'
  }
};