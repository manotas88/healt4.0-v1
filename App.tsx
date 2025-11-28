import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Health40 from './components/Health40';
import Regulatory from './components/Regulatory';
import AiAssistant from './components/AiAssistant';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.HEALTH_40:
        return <Health40 />;
      case View.REGULATORY:
        return <Regulatory />;
      case View.AI_ASSISTANT:
        return <AiAssistant />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="pl-64 transition-all duration-300">
        {/* Top Bar */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              {currentView === View.DASHBOARD && "Panel de Control Unificado"}
              {currentView === View.HEALTH_40 && "Tecnologías Health 4.0"}
              {currentView === View.REGULATORY && "Gestión de Riesgos & Calidad"}
              {currentView === View.AI_ASSISTANT && "Asistente Inteligente"}
            </h1>
            <p className="text-xs text-slate-500">Estudiante de Maestría • PharmaBioServ Project</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
               <img src="https://picsum.photos/100/100" alt="Profile" className="h-full w-full object-cover" />
             </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;