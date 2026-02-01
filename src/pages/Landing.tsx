import React from 'react';
import { Activity, ArrowRight, ShieldCheck, MonitorDown } from 'lucide-react';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
interface LandingProps {
  onStart: () => void;
}
export function Landing({ onStart }: LandingProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-slate-200/50 to-transparent -z-10" />

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6
        }}
        className="max-w-md w-full flex flex-col items-center text-center">

        {/* Logo / Icon */}
        <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-8 border border-slate-100">
          <MonitorDown className="text-blue-600 w-10 h-10" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">
          VentiQ
        </h1>
        <h2 className="text-lg font-medium text-slate-500 mb-6">
          Clinical Decision Support
        </h2>

        {/* Description */}
        <p className="text-slate-600 mb-10 leading-relaxed">
          Herramienta educativa para interpretar parámetros ventilatorios,
          validar datos clínicos y generar reportes estructurados.
        </p>

        {/* CTA */}
        <Button
          onClick={onStart}
          size="lg"
          className="w-full shadow-lg shadow-blue-900/10 mb-12 group">

          Iniciar
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-12">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <ShieldCheck className="w-6 h-6 text-emerald-500 mb-2" />
            <p className="text-xs font-semibold text-slate-900">
              Validación Humana
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <Activity className="w-6 h-6 text-blue-500 mb-2" />
            <p className="text-xs font-semibold text-slate-900">
              Análisis Clínico
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-auto pt-8 border-t border-slate-200 w-full">
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Esta aplicación es educativa. No reemplaza el juicio clínico ni
            protocolos institucionales.
          </p>
        </div>
      </motion.div>
    </div>);

}