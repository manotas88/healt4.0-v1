import React from 'react';
import { View } from '../types';
import { LayoutDashboard, Network, Scale, BrainCircuit } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  
  const menuItems = [
    { id: View.DASHBOARD, label: 'Scientific Dashboard', icon: LayoutDashboard },
    { id: View.HEALTH_40, label: 'Health 4.0 Tech', icon: Network },
    { id: View.REGULATORY, label: 'Regulatory & Risk', icon: Scale },
    { id: View.AI_ASSISTANT, label: 'AI Thinking Mode', icon: BrainCircuit },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-50">
      
      {/* Brand Logo Area */}
      <div className="p-6 border-b border-slate-100 flex flex-col items-center">
        <div className="w-full h-12 bg-white flex items-center justify-center mb-2">
           {/* Placeholder for PBSV Logo - recreated via CSS text for simplicity/reliability */}
           <h1 className="text-3xl font-bold tracking-tighter text-slate-800">
             PBS<span className="text-pbsv-green">V</span>
           </h1>
        </div>
        <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">PharmaBioServ</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-pbsv-blue text-white shadow-md shadow-blue-100' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-pbsv-blue'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Student Info */}
      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
          <p className="text-xs font-bold text-slate-700">Máster en Innovación</p>
          <p className="text-[10px] text-slate-500">Reto Temática 4</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;