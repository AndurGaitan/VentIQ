import React, { useState } from 'react';
import { Landing } from './pages/Landing';
import { ScanScreen } from './pages/ScanScreen';
import { ValidateScreen } from './pages/ValidateScreen';
import { AlertsScreen } from './pages/AlertsScreen';
import { AsynchronyScreen } from './pages/AsynchronyScreen';
import { HandoffScreen } from './pages/HandoffScreen';
import { useVentilatorData } from './hooks/useVentilatorData';
import { AsynchronyAIResult } from './data/asynchronyTypes';
type Screen =
'landing' |
'scan' |
'validate' |
'alerts' |
'asynchrony' |
'handoff';
export function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const {
    parameters,
    updateParameter,
    alerts,
    runAnalysis,
    asynchronyResult,
    setAsynchrony,
    handoffHistory,
    saveHandoff,
    resetSession
  } = useVentilatorData();
  const navigateTo = (screen: Screen) => {
    window.scrollTo(0, 0);
    setCurrentScreen(screen);
  };
  const handleScanCapture = (imageData?: string) => {
    if (imageData) {
      setCapturedImage(imageData);
    }
    navigateTo('validate');
  };
  const handleValidationConfirm = () => {
    runAnalysis();
    navigateTo('alerts');
  };
  const handleAsynchronyComplete = (result: AsynchronyAIResult) => {
    setAsynchrony(result);
    navigateTo('handoff');
  };
  const handleNewScan = () => {
    resetSession();
    setCapturedImage(null);
    navigateTo('scan');
  };
  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <Landing onStart={() => navigateTo('scan')} />;
      case 'scan':
        return (
          <ScanScreen
            onCapture={handleScanCapture}
            onCancel={() => navigateTo('landing')} />);


      case 'validate':
        return (
          <ValidateScreen
            parameters={parameters}
            onUpdate={updateParameter}
            onConfirm={handleValidationConfirm}
            capturedImage={capturedImage} />);


      case 'alerts':
        return (
          <AlertsScreen
            alerts={alerts}
            onHandoff={() => navigateTo('handoff')}
            onAsynchrony={() => navigateTo('asynchrony')}
            onBack={() => navigateTo('validate')} />);


      case 'asynchrony':
        return (
          <AsynchronyScreen
            onComplete={handleAsynchronyComplete}
            onBack={() => navigateTo('alerts')}
            onSkip={() => navigateTo('handoff')} />);


      case 'handoff':
        return (
          <HandoffScreen
            parameters={parameters}
            alerts={alerts}
            asynchronyResult={asynchronyResult}
            history={handoffHistory}
            onSave={saveHandoff}
            onBack={() => navigateTo('alerts')}
            onNewScan={handleNewScan} />);


      default:
        return <Landing onStart={() => navigateTo('scan')} />;
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <main className="w-full min-h-screen mx-auto bg-white shadow-2xl overflow-hidden">
        {renderScreen()}
      </main>
    </div>);

}