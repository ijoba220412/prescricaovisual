import React from "react";
import { PillIcon, CapsuleIcon, SyrupIcon, DropperIcon, HeartVesselIcon, HeadsetPainIcon, StomachIcon, EyeIcon, LungIcon, BrainIcon, BoneIcon, BugIcon, ThermometerIcon, DropletsIcon, EarIcon, MuscleIcon, FireStomachIcon } from "../lib/icons";
import { User, Stethoscope, Building2, Sun, Moon, Sunrise, Sunset } from "lucide-react";

interface PrescriptionItem {
  medicamentoId?: string;
  nome: string;
  apresentacao: string;
  indicacao: string;
  dose: string | number;
  frequenciaVisual?: string;
}

interface VisualPrescriptionProps {
  paciente: { nome: string; prontuario?: string };
  profissional: { nome: string; registro?: string; numeroRegistro?: string };
  instituicao: { nome: string; logoUrl?: string };
  itens: PrescriptionItem[];
}

const getIndicationIcon = (indicacao: string) => {
  const normalized = indicacao.toLowerCase();
  
  if (normalized.includes("alergia") || normalized.includes("coceira") || normalized.includes("espirro")) {
    return <BugIcon size={64} />;
  }
  if (normalized.includes("ouvido") || normalized.includes("otite") || normalized.includes("escuta")) {
    return <EarIcon size={64} />;
  }
  if (normalized.includes("músculo") || normalized.includes("muscular") || normalized.includes("corpo") || normalized.includes("fisgada") || normalized.includes("cãibra")) {
    return <MuscleIcon size={64} />;
  }
  if (normalized.includes("azia") || normalized.includes("queimação") || normalized.includes("refluxo") || normalized.includes("má digestão")) {
    return <FireStomachIcon size={64} />;
  }
  if (normalized.includes("nervoso") || normalized.includes("cérebro") || normalized.includes("neurológico") || normalized.includes("convulsão") || normalized.includes("epilepsia")) {
    return <BrainIcon size={64} />;
  }
  if (normalized.includes("osso") || normalized.includes("fratura") || normalized.includes("articulação") || normalized.includes("coluna")) {
    return <BoneIcon size={64} />;
  }
  if (normalized.includes("febre") || normalized.includes("infecção") || normalized.includes("inflamação")) {
    return <ThermometerIcon size={64} />;
  }
  if (normalized.includes("gripe") || normalized.includes("resfriado") || normalized.includes("nariz") || normalized.includes("escorrimento")) {
    return <DropletsIcon size={64} />;
  }
  if (normalized.includes("dor") || normalized.includes("cabeça") || normalized.includes("enxaqueca")) {
    return <HeadsetPainIcon size={64} />;
  }
  if (normalized.includes("coração") || normalized.includes("entupimento") || normalized.includes("pressão")) {
    return <HeartVesselIcon size={64} />;
  }
  if (normalized.includes("estômago") || normalized.includes("barriga") || normalized.includes("digestão") || normalized.includes("gastrite")) {
    return <StomachIcon size={64} />;
  }
  if (normalized.includes("olho") || normalized.includes("visão") || normalized.includes("conjuntivite")) {
    return <EyeIcon size={64} />;
  }
  if (normalized.includes("pulmão") || normalized.includes("respiração") || normalized.includes("tosse") || normalized.includes("asma") || normalized.includes("bronquite")) {
    return <LungIcon size={64} />;
  }
  
  // Default fallback
  return <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-2xl">💊</div>;
};

const getFormIcon = (form: string, size = 32) => {
  switch (form) {
    case "comprimido": return <PillIcon size={size} color="#3b82f6" />;
    case "cápsula": return <CapsuleIcon size={size} color="#ef4444" />;
    case "líquido/xarope": return <SyrupIcon size={size} color="#10b981" />;
    case "gota": return <DropperIcon size={size} color="#f59e0b" />;
    default: return null;
  }
};

const TimeBadge = ({ time }: { time: string }) => {
  switch (time) {
    case "manha": return <div className="flex flex-col items-center"><Sunrise className="text-yellow-500" size={48} /></div>;
    case "almoço": return <div className="flex flex-col items-center"><Sun className="text-orange-500" size={48} /></div>;
    case "tarde": return <div className="flex flex-col items-center"><Sunset className="text-orange-400" size={48} /></div>;
    case "noite": return <div className="flex flex-col items-center"><Moon className="text-blue-900" size={48} /></div>;
    default: return null;
  }
};

export const VisualPrescription = React.forwardRef<HTMLDivElement, VisualPrescriptionProps>(({ paciente, profissional, instituicao, itens }, ref) => {
  return (
    <div ref={ref} className="p-8 bg-white max-w-[800px] mx-auto border-4 border-gray-100 min-h-[1100px] flex flex-col print:p-4 print:border-0">
      {/* Header */}
      <header className="flex justify-between items-center border-b-4 border-gray-100 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border-2 border-blue-100">
            <Building2 size={40} />
          </div>
          {paciente.prontuario && (
            <div className="flex flex-col">
               <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Prontuário</span>
               <span className="text-lg font-mono font-bold text-blue-800">{paciente.prontuario}</span>
            </div>
          )}
        </div>
        <div className="flex gap-6">
          {/* Alerta de Alergia se existir */}
          {(paciente as any).temAlergia && (
            <div className="flex flex-col items-center justify-center px-4 bg-red-50 border-2 border-red-200 rounded-2xl animate-pulse">
               <span className="text-[10px] font-black text-red-600 uppercase">ALERGIA!</span>
               <span className="text-xs font-bold text-red-700">{(paciente as any).alergiasDescricao || "Sím sim"}</span>
            </div>
          )}
          <div className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200">
               <User size={32} />
            </div>
            <div className="text-[10px] font-bold text-gray-500 uppercase">{paciente.nome}</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200">
               <Stethoscope size={32} />
            </div>
            <div className="text-[10px] font-bold text-gray-500 uppercase">{profissional.nome}</div>
          </div>
        </div>
      </header>

      {/* Grid Legend - Visual only */}
      <div className="grid grid-cols-5 border-2 border-gray-50 bg-gray-50/50 rounded-xl p-4 mb-8 text-center">
        <div className="flex flex-col items-center gap-1">
          <div className="p-2 bg-white rounded-lg shadow-sm">{getFormIcon("comprimido", 24)}</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="p-2 bg-white rounded-lg shadow-sm">{getFormIcon("cápsula", 24)}</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="p-2 bg-white rounded-lg shadow-sm">{getFormIcon("líquido/xarope", 24)}</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="p-2 bg-white rounded-lg shadow-sm">{getFormIcon("gota", 24)}</div>
        </div>
        <div className="flex flex-col items-center gap-1">
           <div className="p-2 bg-white rounded-lg shadow-sm flex items-center justify-center gap-1">
             <HeartVesselIcon size={24} />
             <HeadsetPainIcon size={24} />
           </div>
        </div>
      </div>

      {/* Prescription Rows */}
      <div className="flex-1">
        {itens.map((item, idx) => (
          <div key={idx} className="flex items-stretch border-2 border-gray-100 rounded-2xl mb-6 overflow-hidden shadow-sm">
            {/* Indication - The "Why" */}
            <div className="w-1/4 bg-gray-50 flex items-center justify-center p-6 border-r-2 border-gray-100">
               {getIndicationIcon(item.indicacao)}
            </div>

            {/* Time badge - The "When" */}
            <div className="w-1/4 flex flex-col items-center justify-center gap-2 p-4 border-r-2 border-gray-100">
               <TimeBadge time={item.frequenciaVisual} />
            </div>

            {/* Dosage - The "How much" */}
            <div className="flex-1 flex flex-wrap items-center justify-center gap-4 p-6 bg-white">
              {(() => {
                const doseStr = String(item.dose);
                const match = doseStr.match(/(\d+)/);
                const quantity = match ? parseInt(match[1]) : 1;
                
                return Array.from({ length: Math.min(quantity, 10) }).map((_, i) => (
                  <div key={i} className="animate-in fade-in zoom-in duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                    {getFormIcon(item.apresentacao, 56)}
                  </div>
                ));
              })()}
              {String(item.dose) === "0" && <div className="text-gray-100 italic">...</div>}
            </div>
          </div>
        ))}
      </div>

      {/* Footer - No text if possible, but date is fine for record */}
      <footer className="mt-auto pt-8 border-t-2 border-gray-100 flex justify-between items-end opacity-50 text-[10px] uppercase font-bold tracking-widest">
         <div>{new Date().toLocaleDateString()}</div>
         <div className="flex items-center gap-2">
           <div className="w-12 h-0.5 bg-gray-300"></div>
           <Stethoscope size={16} />
         </div>
      </footer>
    </div>
  );
});

VisualPrescription.displayName = "VisualPrescription";
