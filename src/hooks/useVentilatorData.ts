import { useState } from 'react';
import { VentilatorParameters, Alert, generateAlerts } from '../data/alertRules';
import { AsynchronyAIResult } from '../data/asynchronyTypes';

export interface HandoffEntry {
  id: string;
  timestamp: string;
  parameters: VentilatorParameters;
  alerts: Alert[];
  asynchronyResult: AsynchronyAIResult | null;
  decisions: string;
  procedures: string;
  observations: string;
  pending: string;
}

const INITIAL_PARAMS: VentilatorParameters = {
  mode: 'VCV',
  fio2: 60,
  peep: 12,
  ppeak: 28,
  spo2: 92
};

export function useVentilatorData() {
  const [parameters, setParameters] =
  useState<VentilatorParameters>(INITIAL_PARAMS);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [asynchronyResult, setAsynchronyResult] =
  useState<AsynchronyAIResult | null>(null);
  const [handoffHistory, setHandoffHistory] = useState<HandoffEntry[]>([]);

  const updateParameter = (
  key: keyof VentilatorParameters,
  value: string | number) =>
  {
    setParameters((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const runAnalysis = () => {
    const newAlerts = generateAlerts(parameters);
    setAlerts(newAlerts);
  };

  const setAsynchrony = (result: AsynchronyAIResult | null) => {
    setAsynchronyResult(result);
  };

  const saveHandoff = (
  entry: Omit<
    HandoffEntry,
    'id' | 'timestamp' | 'parameters' | 'alerts' | 'asynchronyResult'>) =>

  {
    const newEntry: HandoffEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      parameters: { ...parameters },
      alerts: [...alerts],
      asynchronyResult: asynchronyResult
    };

    setHandoffHistory((prev) => [newEntry, ...prev]);
  };

  const resetSession = () => {
    setParameters(INITIAL_PARAMS);
    setAlerts([]);
    setAsynchronyResult(null);
  };

  return {
    parameters,
    updateParameter,
    alerts,
    runAnalysis,
    asynchronyResult,
    setAsynchrony,
    handoffHistory,
    saveHandoff,
    resetSession
  };
}