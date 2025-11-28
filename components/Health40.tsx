import React from 'react';
import { 
  Cpu, Wifi, Cloud, Shield, Printer, Database, 
  Glasses, BarChart3, Binary
} from 'lucide-react';

const technologies = [
  {
    title: "Autonomous Robots",
    desc: "Asistencia quirúrgica y logística automatizada.",
    icon: <Cpu className="w-8 h-8 text-orange-500" />,
    bg: "bg-orange-50",
    border: "border-orange-200"
  },
  {
    title: "AI & Quantum",
    desc: "Diagnóstico predictivo y procesamiento masivo.",
    icon: <Binary className="w-8 h-8 text-blue-500" />,
    bg: "bg-blue-50",
    border: "border-blue-200"
  },
  {
    title: "Signal Processing",
    desc: "Análisis 1D, 2D, 3D de bioseñales complejas.",
    icon: <BarChart3 className="w-8 h-8 text-indigo-500" />,
    bg: "bg-indigo-50",
    border: "border-indigo-200"
  },
  {
    title: "Internet of Things (IoT)",
    desc: "Interconexión de dispositivos médicos y wearables.",
    icon: <Wifi className="w-8 h-8 text-green-500" />,
    bg: "bg-green-50",
    border: "border-green-200"
  },
  {
    title: "Cloud Computing",
    desc: "Infraestructura escalable para telemedicina.",
    icon: <Cloud className="w-8 h-8 text-sky-500" />,
    bg: "bg-sky-50",
    border: "border-sky-200"
  },
  {
    title: "Cyber Security",
    desc: "Protección de datos sensibles del paciente (HIPAA/GDPR).",
    icon: <Shield className="w-8 h-8 text-red-500" />,
    bg: "bg-red-50",
    border: "border-red-200"
  },
  {
    title: "Additive Manufacturing",
    desc: "Impresión 3D de prótesis y tejidos biológicos.",
    icon: <Printer className="w-8 h-8 text-yellow-500" />,
    bg: "bg-yellow-50",
    border: "border-yellow-200"
  },
  {
    title: "Augmented Reality",
    desc: "Visualización intraoperatoria y formación médica.",
    icon: <Glasses className="w-8 h-8 text-purple-500" />,
    bg: "bg-purple-50",
    border: "border-purple-200"
  },
  {
    title: "Big Data Analytics",
    desc: "Gestión de datos como activo estratégico.",
    icon: <Database className="w-8 h-8 text-teal-500" />,
    bg: "bg-teal-50",
    border: "border-teal-200"
  }
];

const Health40: React.FC = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Header based on PDF "Health 4.0 as a combination of..." */}
      <div className="bg-gradient-to-r from-pbsv-blue to-blue-600 rounded-xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Health 4.0 Paradigm</h2>
          <p className="text-blue-100 max-w-2xl text-lg">
            La combinación de <strong>Smart & Connected Health</strong> con el <strong>Paradigma de Industria 4.0</strong>.
            Digitalizar la salud es la clave para la medicina de precisión.
          </p>
        </div>
        {/* Abstract background decorative circles */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl"></div>
      </div>

      {/* The eVIDA 4.0 Wheel Recreated as Grid */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="bg-pbsv-green text-white text-xs px-2 py-1 rounded">eVIDA 4.0</span>
          Tecnologías Habilitadoras
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-xl border ${tech.border} ${tech.bg} hover:shadow-md transition-shadow cursor-default`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-slate-800">{tech.title}</h4>
                {tech.icon}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Sensor Technology Detail */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-lg mb-3">Integración de Sistemas (Basado en Píldora 1.1)</h3>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-sm text-slate-600">
           <div className="p-4 bg-slate-50 rounded-lg flex-1">
             <strong className="block text-slate-900 mb-1">Sensor Technology</strong>
             Captura de datos fisiológicos (HR, HRV, BR).
           </div>
           <div className="hidden md:block text-slate-300">→</div>
           <div className="p-4 bg-slate-50 rounded-lg flex-1">
             <strong className="block text-slate-900 mb-1">Networking & IoT</strong>
             Transmisión segura a la nube.
           </div>
           <div className="hidden md:block text-slate-300">→</div>
           <div className="p-4 bg-slate-50 rounded-lg flex-1">
             <strong className="block text-slate-900 mb-1">Machine Learning</strong>
             Análisis de estrés y adaptación del juego.
           </div>
           <div className="hidden md:block text-slate-300">→</div>
           <div className="p-4 bg-slate-50 rounded-lg flex-1">
             <strong className="block text-slate-900 mb-1">Decision Support</strong>
             Feedback clínico para el terapeuta.
           </div>
        </div>
      </div>

    </div>
  );
};

export default Health40;