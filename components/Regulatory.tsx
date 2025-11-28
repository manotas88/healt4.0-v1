import React from 'react';
import { FileText, AlertTriangle, CheckCircle, Scale } from 'lucide-react';

const Regulatory: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header - PBSV Context */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-pbsv-blue">Regulatory & Compliance Context</h2>
          <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">PharmaBioServ Inspired</span>
        </div>
        <p className="text-slate-600">
          El desarrollo de "Medical Devices" (SaMD) requiere un cumplimiento estricto de normativas (ISO 13485, ISO 14971) y una clasificación adecuada ante la FDA/EMA.
        </p>
      </div>

      {/* Risk Management Matrix - Recreating the heatmap from the PDF */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h3 className="text-xl font-bold text-slate-800">ISO 14971: Matriz de Gestión de Riesgos</h3>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-6 gap-1 text-center text-xs font-semibold text-slate-700 mb-1">
              <div className="flex items-end justify-center pb-2">Probabilidad ↓</div>
              <div className="bg-slate-100 p-2">Negligible</div>
              <div className="bg-slate-100 p-2">Minor</div>
              <div className="bg-slate-100 p-2">Serious</div>
              <div className="bg-slate-100 p-2">Critical</div>
              <div className="bg-slate-100 p-2">Catastrophic</div>
            </div>

            {/* Matrix Rows */}
            {[
              { label: 'Frequent', vals: ['Low', 'Medium', 'High', 'High', 'High'] },
              { label: 'Probable', vals: ['Low', 'Medium', 'Medium', 'High', 'High'] },
              { label: 'Occasional', vals: ['Low', 'Low', 'Medium', 'Medium', 'High'] },
              { label: 'Remote', vals: ['Low', 'Low', 'Low', 'Medium', 'High'] },
              { label: 'Improbable', vals: ['Low', 'Low', 'Low', 'Low', 'Medium'] },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-6 gap-1 text-center text-xs text-white h-10 mb-1">
                <div className="bg-slate-50 text-slate-600 font-semibold flex items-center justify-center border border-slate-100">
                  {row.label}
                </div>
                {row.vals.map((val, j) => {
                  let colorClass = 'bg-green-400'; // Low
                  if (val === 'Medium') colorClass = 'bg-orange-400';
                  if (val === 'High') colorClass = 'bg-red-500';
                  
                  return (
                    <div key={j} className={`${colorClass} flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity rounded-sm`}>
                      {val}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3 text-right">Adaptado de la píldora "Design Risk Management"</p>
        </div>
      </section>

      {/* TRL Levels & Device Class */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* FDA Class */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
           <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
             <Scale className="w-5 h-5 text-pbsv-blue" />
             Clasificación FDA (Medical Device)
           </h3>
           <div className="space-y-3">
             <div className="p-3 bg-green-50 rounded-lg border border-green-100">
               <span className="font-bold text-green-800 block">Class I</span>
               <span className="text-xs text-green-700">Riesgo Bajo. Generalmente exento de 510(k). Controles generales.</span>
             </div>
             <div className="p-3 bg-orange-50 rounded-lg border border-orange-200 ring-2 ring-orange-200">
               <div className="flex justify-between">
                <span className="font-bold text-orange-800 block">Class II (Nuestro Objetivo)</span>
                <CheckCircle className="w-4 h-4 text-orange-600" />
               </div>
               <span className="text-xs text-orange-700">Riesgo Moderado. Requiere 510(k) Premarket Notification. Controles especiales (Software Validation).</span>
             </div>
             <div className="p-3 bg-red-50 rounded-lg border border-red-100">
               <span className="font-bold text-red-800 block">Class III</span>
               <span className="text-xs text-red-700">Riesgo Alto. Requiere PMA (Premarket Approval). Soporte de vida.</span>
             </div>
           </div>
        </div>

        {/* TRL Scale */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-pbsv-blue" />
            Madurez Tecnológica (TRL)
          </h3>
          <ul className="space-y-2 text-sm text-slate-600 relative pl-4 border-l-2 border-slate-200">
             <li className="relative">
               <span className="absolute -left-[21px] top-1 w-3 h-3 bg-slate-300 rounded-full"></span>
               <strong>TRL 1-3:</strong> Investigación básica y prueba de concepto (Lab).
             </li>
             <li className="relative">
               <span className="absolute -left-[21px] top-1 w-3 h-3 bg-blue-500 ring-4 ring-blue-100 rounded-full"></span>
               <strong className="text-pbsv-blue">TRL 4-6:</strong> Validación en entorno relevante (Estado Actual).
             </li>
             <li className="relative">
                <span className="absolute -left-[21px] top-1 w-3 h-3 bg-slate-300 rounded-full"></span>
               <strong>TRL 7-9:</strong> Prototipo operativo y despliegue comercial.
             </li>
          </ul>
        </div>

      </div>

    </div>
  );
};

export default Regulatory;