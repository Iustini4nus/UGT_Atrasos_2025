import React, { useState } from 'react';
import { Group, Band, Turnicidad, CalculationResult, Residencia } from './types';
import { SALARY_DATA } from './constants';
import { Calculator, AlertTriangle, ShieldCheck, Check, Info, Users, Lock, Printer, Share2, HelpCircle, X, ChevronDown, Calendar, Briefcase, MapPin, Coins } from 'lucide-react';

// --- Helper Functions ---
const calculateArrears = (
  group: Group,
  band: Band,
  level: number,
  trieniosCount: number,
  turnicidad: Turnicidad,
  irregularidad: boolean,
  jornadaPartida: boolean,
  especialResponsabilidad: boolean,
  residencia: Residencia,
  monthsPayable: number
): CalculationResult | null => {
  const groupData = SALARY_DATA[group];
  if (!groupData) return null;

  const bandData = groupData.bands[band];
  if (!bandData) return null;

  const levelData = bandData.levels.find(l => l.level === level);
  if (!levelData) return null;

  // 1. Annual Base 2025 (Level + Band)
  const annualBase2025 = levelData.salaryBase + bandData.bandValue;

  // 2. Annual Trienios 2025
  const trienioData = groupData.trienios[level];
  let annualTrienios2025 = 0;
  
  if (trienioData && trieniosCount > 0) {
      const countTier1 = Math.min(trieniosCount, 5);
      const countTier2 = Math.max(0, trieniosCount - 5);
      
      annualTrienios2025 = (countTier1 * trienioData.tier1) + (countTier2 * trienioData.tier2);
  }

  // 3. Annual Turnicidad 2025
  let annualTurnicidad2025 = 0;
  if (turnicidad !== Turnicidad.NONE) {
    annualTurnicidad2025 = groupData.turnicidad[turnicidad]?.[level] || 0;
  }

  // 4. Irregularidad Horaria
  let annualIrregularidad2025 = 0;
  if (irregularidad) {
    annualIrregularidad2025 = groupData.irregularidad[band]?.[level] || 0;
  }

  // 5. Jornada Partida
  let annualJornadaPartida2025 = 0;
  if (jornadaPartida) {
    annualJornadaPartida2025 = groupData.jornadaPartida[band]?.[level] || 0;
  }

  // 6. Especial Responsabilidad
  let annualEspecialResp2025 = 0;
  if (especialResponsabilidad) {
    annualEspecialResp2025 = groupData.especialResponsabilidad[band]?.[level] || 0;
  }

  // 7. Residencia
  let annualResidencia2025 = 0;
  if (residencia !== Residencia.NONE) {
    annualResidencia2025 = groupData.residencia[residencia]?.[level] || 0;
  }

  // 8. Trienios Residencia
  let annualTrieniosResidencia2025 = 0;
  if (residencia !== Residencia.NONE && trieniosCount > 0) {
    const trienioResRate = groupData.trieniosResidencia[residencia]?.[level] || 0;
    annualTrieniosResidencia2025 = trienioResRate * trieniosCount;
  }

  // --- Math Logic ---
  const calcDiff = (annualVal2025: number) => {
    // Inverse calculation: Value2024 = Value2025 / 1.025
    // Diff = Value2025 - Value2024
    const annualVal2024 = annualVal2025 / 1.025;
    const annualDiff = annualVal2025 - annualVal2024;
    
    // We calculate the value of ONE month (annual / 14)
    const monthlyDiff = annualDiff / 14;
    
    // Then multiply by the user selected months (default 12)
    return monthlyDiff * monthsPayable;
  };

  const baseArrears = calcDiff(annualBase2025);
  const trieniosArrears = calcDiff(annualTrienios2025);
  const turnicidadArrears = calcDiff(annualTurnicidad2025);
  const irregularidadArrears = calcDiff(annualIrregularidad2025);
  const jornadaPartidaArrears = calcDiff(annualJornadaPartida2025);
  const especialResponsabilidadArrears = calcDiff(annualEspecialResp2025);
  const residenciaArrears = calcDiff(annualResidencia2025);
  const trieniosResidenciaArrears = calcDiff(annualTrieniosResidencia2025);

  const totalArrears = baseArrears + trieniosArrears + turnicidadArrears + irregularidadArrears + jornadaPartidaArrears + especialResponsabilidadArrears + residenciaArrears + trieniosResidenciaArrears;
  const totalAnnual2025 = annualBase2025 + annualTrienios2025 + annualTurnicidad2025 + annualIrregularidad2025 + annualJornadaPartida2025 + annualEspecialResp2025 + annualResidencia2025 + annualTrieniosResidencia2025;

  return {
    baseArrears,
    trieniosArrears,
    turnicidadArrears,
    irregularidadArrears,
    jornadaPartidaArrears,
    especialResponsabilidadArrears,
    residenciaArrears,
    trieniosResidenciaArrears,
    totalArrears,
    totalAnnual2025
  };
};

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(val);
};

// --- Sub-Components ---

const HelpModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm transition-all" onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative animate-fade-in-up border border-white/50" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-ugt-red transition-colors bg-gray-100 rounded-full p-2">
          <X size={20} />
        </button>
        <h3 className="text-xl font-black text-gray-900 mb-2 flex items-center gap-2">
          <Info className="text-ugt-red" />
          ¿Dónde encuentro esto?
        </h3>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          Revisa la <strong>cabecera de tu nómina</strong>. Busca el recuadro "Datos Profesionales" o "Categoría".
        </p>
        <div className="bg-gray-100 p-6 rounded-2xl border-2 border-dashed border-gray-300 mb-6 relative overflow-hidden group">
          <div className="space-y-3 text-xs font-mono text-gray-400 select-none opacity-60">
             <div className="h-2 w-1/3 bg-gray-300 rounded-full"></div>
             <div className="flex justify-between gap-4">
                <div className="h-2 w-1/4 bg-gray-300 rounded-full"></div>
                <div className="h-6 w-1/3 bg-ugt-red/10 border border-ugt-red rounded-lg animate-pulse"></div>
             </div>
             <div className="h-2 w-full bg-gray-300 rounded-full"></div>
             <div className="h-2 w-2/3 bg-gray-300 rounded-full"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="bg-white px-3 py-1.5 text-xs font-bold text-ugt-red shadow-lg rounded-lg border border-ugt-red transform -rotate-6 scale-110">
               Nivel / Grupo aquí
             </span>
          </div>
        </div>
        <button onClick={onClose} className="w-full bg-gradient-to-r from-ugt-gradientStart to-ugt-gradientEnd text-white font-bold py-4 rounded-xl shadow-lg shadow-ugt-red/30 hover:shadow-xl hover:scale-[1.02] transition-all">
          Entendido
        </button>
      </div>
    </div>
  );
};

const TicketRow = ({ label, amount, isTotal = false }: { label: string, amount: number, isTotal?: boolean }) => {
  if (amount === 0) return null;
  return (
    <div className={`flex justify-between items-end py-3 border-b border-dashed border-gray-200 ${isTotal ? 'pt-8 border-t-2 border-gray-900 border-dashed border-b-0 mt-2' : ''}`}>
      <span className={`tracking-tight leading-snug ${isTotal ? 'font-black text-gray-900 text-lg uppercase' : 'text-gray-500 font-mono-ticket uppercase text-sm'}`}>
        {label}
      </span>
      <span className={`${isTotal ? 'font-black text-4xl text-ugt-red' : 'font-bold text-gray-800 font-mono text-base'} tabular-nums leading-none ml-4`}>
        {formatCurrency(amount)}
      </span>
    </div>
  );
};

const Header = () => (
  <header className="fixed w-full top-0 z-40 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm">
    <div className="max-w-4xl mx-auto px-4 py-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Branding */}
        <div className="flex items-center gap-3 group">
          <div className="bg-ugt-red p-2 rounded-full shadow-lg shadow-ugt-red/20 shrink-0 transform group-hover:scale-105 transition-transform flex items-center justify-center w-12 h-12">
             <div className="flex flex-col items-center justify-center leading-none">
                <span className="font-black text-white text-xl tracking-tighter">UGT</span>
             </div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-gray-900 text-lg leading-none tracking-tight">FeSMC</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 leading-tight">Sector Marítimo Portuario</span>
          </div>
        </div>
        
        {/* Prominent App Title */}
        <div className="w-full sm:w-auto">
           <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-100 shadow-inner text-gray-700">
             <Calculator className="w-4 h-4 text-ugt-red flex-shrink-0" strokeWidth={2.5} /> 
             <span className="font-bold text-xs sm:text-sm uppercase tracking-tight">
               Calculadora Incremento 2,5% 2025
             </span>
           </div>
        </div>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="py-12 px-4 mt-auto border-t border-gray-200/50 bg-white">
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-gray-50 rounded-full mb-2 ring-4 ring-gray-100 shadow-sm">
          <Users className="w-6 h-6 text-gray-400" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">¿Dudas con tu nómina?</h3>
          <p className="text-sm leading-relaxed max-w-md mx-auto text-gray-500">
            Contacta con tus <strong>delegadas y delegados</strong> de UGT en la Autoridad Portuaria. 
            Defendemos tus derechos y garantizamos que cobres lo que te corresponde.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-6 text-xs text-gray-500 leading-relaxed border border-gray-100 flex flex-col sm:flex-row gap-4 items-center sm:items-start text-left shadow-inner">
        <div className="bg-white p-2 rounded-lg shadow-sm shrink-0">
          <Lock className="w-4 h-4 text-gray-400" />
        </div>
        <p>
          Herramienta de cálculo auxiliar creada por el <strong>Sector Marítimo Portuario de FeSMC-UGT</strong>. 
          Los cálculos son estimaciones basadas en el incremento del 2,5% aprobado por RDL. 
          Los datos introducidos no se almacenan ni se envían a ningún servidor, el procesamiento es 100% local en tu dispositivo.
        </p>
      </div>

      <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
        <p>Herramienta informativa de UGT • Sector Marítimo Portuario</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [step, setStep] = useState<'input' | 'result'>('input');
  const [showHelp, setShowHelp] = useState(false);
  const [formData, setFormData] = useState({
    group: Group.II,
    band: Band.I,
    level: 1,
    trienios: 0,
    turnicidad: Turnicidad.NONE,
    irregularidad: false,
    jornadaPartida: false,
    especialResponsabilidad: false,
    residencia: Residencia.NONE,
    monthsPayable: 12
  });
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    const res = calculateArrears(
      formData.group,
      formData.band,
      formData.level,
      formData.trienios,
      formData.turnicidad,
      formData.irregularidad,
      formData.jornadaPartida,
      formData.especialResponsabilidad,
      formData.residencia,
      formData.monthsPayable
    );
    setResult(res);
    setStep('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setStep('input');
    setResult(null);
  };

  const handleShare = () => {
    const text = `Compañero/a, calcula tus atrasos del 2,5% con esta herramienta de UGT: ${window.location.href}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const availableLevels = formData.group === Group.II ? [1,2,3,4,5,6,7,8] : [1,2,3,4,5,6,7];
  const showBandIII = formData.group === Group.III;

  const handleTrieniosChange = (val: string) => {
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0) {
      setFormData({...formData, trienios: num});
    } else if (val === '') {
      setFormData({...formData, trienios: 0});
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans pt-[72px]">
      <Header />
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />

      <main className="flex-grow px-4 py-8 max-w-2xl mx-auto w-full print-container">
        
        {step === 'input' && (
          <div className="space-y-6 animate-fade-in no-print">
            {/* Intro Card */}
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-[2rem] shadow-soft border border-white relative overflow-hidden group">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-ugt-light text-ugt-red text-xs font-bold uppercase tracking-wider rounded-full mb-3 border border-ugt-red/10">Novedad Diciembre</span>
                <h2 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">Calculadora Atrasos</h2>
                <p className="text-gray-600 leading-relaxed text-lg font-medium">
                  Gracias a la presión de <span className="font-black text-ugt-red">UGT</span>, el pasado 3 de diciembre se logró aprobar la subida del <span className="font-black text-ugt-red text-xl inline-block transform hover:scale-110 transition-transform">2,5%</span>. 
                  Calcula aquí los atrasos que hemos conseguido para ti.
                </p>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-5 rotate-12 transform group-hover:scale-110 transition-transform duration-700">
                 <ShieldCheck size={200} />
              </div>
            </div>

            <div className="grid gap-6">
              
              {/* Sección: Datos Profesionales */}
              <div className="soft-card p-6 rounded-[2rem]">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-ugt-light text-ugt-red">
                      <Briefcase size={20} strokeWidth={2.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-none">Datos Profesionales</h3>
                      <p className="text-xs text-gray-500 font-medium mt-1">Grupo y Nivel Salarial</p>
                    </div>
                  </div>
                  <button onClick={() => setShowHelp(true)} className="text-gray-400 hover:text-ugt-red p-2 hover:bg-red-50 rounded-xl transition-all" title="Ayuda">
                    <HelpCircle size={22} />
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Grupo selector as huge tabs */}
                  <div>
                    <div className="grid grid-cols-2 gap-4 p-1 bg-gray-100/80 rounded-2xl">
                      {[Group.II, Group.III].map((g) => (
                        <button
                          key={g}
                          onClick={() => setFormData({...formData, group: g, band: Band.I, level: 1})}
                          className={`py-4 px-4 rounded-xl font-black transition-all text-base sm:text-lg flex flex-col items-center justify-center gap-1 ${
                            formData.group === g 
                              ? 'bg-white text-ugt-red shadow-lg scale-[1.02] ring-1 ring-black/5' 
                              : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
                          }`}
                        >
                          <span>{g}</span>
                          {formData.group === g && <div className="w-8 h-1 bg-ugt-red rounded-full"></div>}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Banda Salarial */}
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block ml-1">Banda Salarial</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[Band.I, Band.II, Band.III].map((b) => {
                        if (b === Band.III && !showBandIII) return null;
                        const isSelected = formData.band === b;
                        return (
                          <button
                            key={b}
                            onClick={() => setFormData({...formData, band: b})}
                            className={`py-4 px-3 rounded-2xl border font-bold text-sm transition-all relative overflow-hidden ${
                              isSelected
                                ? 'bg-ugt-red text-white border-ugt-red shadow-lg shadow-ugt-red/25'
                                : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200 hover:bg-gray-50'
                            }`}
                          >
                            {isSelected && <div className="absolute inset-0 bg-white opacity-10 blur-md"></div>}
                            {b}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Nivel y Trienios Row */}
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Nivel</label>
                      <div className="relative group">
                        <select
                          value={formData.level}
                          onChange={(e) => setFormData({...formData, level: Number(e.target.value)})}
                          className="w-full h-16 pl-4 pr-10 soft-input rounded-2xl appearance-none font-black text-gray-800 text-xl outline-none transition-all cursor-pointer group-hover:bg-white"
                        >
                          {availableLevels.map(l => (
                            <option key={l} value={l}>Nivel {l}</option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400 group-hover:text-ugt-red transition-colors">
                          <ChevronDown size={24} strokeWidth={2.5} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Trienios</label>
                      <div className="flex items-center h-16 soft-input rounded-2xl overflow-hidden p-1 shadow-inner">
                        <button 
                          onClick={() => setFormData(p => ({...p, trienios: Math.max(0, p.trienios - 1)}))}
                          className="w-12 h-full rounded-xl hover:bg-white hover:shadow-sm text-gray-400 hover:text-ugt-red font-bold text-2xl transition-all flex items-center justify-center active:scale-90"
                        >-</button>
                        <input
                          type="number"
                          inputMode="decimal"
                          min="0"
                          value={formData.trienios}
                          onChange={(e) => handleTrieniosChange(e.target.value)}
                          className="flex-1 h-full text-center bg-transparent border-none font-mono font-black text-2xl text-gray-900 outline-none p-0"
                        />
                        <button 
                          onClick={() => setFormData(p => ({...p, trienios: p.trienios + 1}))}
                          className="w-12 h-full rounded-xl hover:bg-white hover:shadow-sm text-gray-400 hover:text-green-600 font-bold text-2xl transition-all flex items-center justify-center active:scale-90"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sección: Complementos */}
              <div className="soft-card p-6 rounded-[2rem]">
                <div className="flex items-center gap-3 mb-8">
                   <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-ugt-light text-ugt-red">
                      <Coins size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-none">Complementos</h3>
                      <p className="text-xs text-gray-500 font-medium mt-1">Turnicidad y Plus</p>
                   </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Turnicidad</label>
                    <div className="relative group">
                      <select
                        value={formData.turnicidad}
                        onChange={(e) => setFormData({...formData, turnicidad: e.target.value as Turnicidad})}
                        className="w-full h-14 pl-4 pr-10 soft-input rounded-2xl appearance-none font-bold text-gray-800 text-base outline-none transition-all cursor-pointer group-hover:bg-white"
                      >
                        <option value={Turnicidad.NONE}>Sin Turnicidad</option>
                        <option value={Turnicidad.A}>Turnicidad A</option>
                        <option value={Turnicidad.B}>Turnicidad B</option>
                        <option value={Turnicidad.C}>Turnicidad C</option>
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400 group-hover:text-ugt-red transition-colors">
                        <ChevronDown size={20} strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    {[
                      { key: 'irregularidad', label: 'Irregularidad Horaria' },
                      { key: 'jornadaPartida', label: 'Jornada Partida' },
                      { key: 'especialResponsabilidad', label: 'Especial Responsabilidad' }
                    ].map((item) => {
                      const isChecked = formData[item.key as keyof typeof formData] as boolean;
                      return (
                        <label key={item.key} className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                          isChecked 
                          ? 'bg-gradient-to-r from-ugt-red to-ugt-dark border-transparent shadow-lg shadow-ugt-red/20 text-white' 
                          : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-md text-gray-600'
                        }`}>
                          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center mr-4 transition-colors shrink-0 ${
                            isChecked ? 'bg-white border-white' : 'bg-gray-50 border-gray-200 group-hover:border-gray-300'
                          }`}>
                            {isChecked && <Check size={14} className="text-ugt-red" strokeWidth={4} />}
                          </div>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => setFormData({...formData, [item.key]: e.target.checked})}
                            className="hidden"
                          />
                          <span className={`font-bold text-sm sm:text-base ${isChecked ? 'text-white' : ''}`}>{item.label}</span>
                          {isChecked && <div className="absolute inset-0 bg-white opacity-10 mix-blend-overlay"></div>}
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

               {/* Sección: Residencia */}
               <div className="soft-card p-6 rounded-[2rem]">
                <div className="flex items-center gap-3 mb-6">
                   <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-ugt-light text-ugt-red">
                      <MapPin size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-none">Residencia</h3>
                      <p className="text-xs text-gray-500 font-medium mt-1">Ubicación geográfica</p>
                   </div>
                </div>
                <div>
                  <div className="relative group">
                    <select
                      value={formData.residencia}
                      onChange={(e) => setFormData({...formData, residencia: e.target.value as Residencia})}
                      className="w-full h-14 pl-4 pr-10 soft-input rounded-2xl appearance-none font-bold text-gray-800 text-base outline-none transition-all cursor-pointer group-hover:bg-white"
                    >
                      <option value={Residencia.NONE}>Sin Complemento de Residencia</option>
                      <option value={Residencia.PALMA}>Palma de Mallorca</option>
                      <option value={Residencia.RESTO_BALEARES}>Resto Islas Baleares</option>
                      <option value={Residencia.CANARIAS_CAPITALES}>Las Palmas / S.C. Tenerife</option>
                      <option value={Residencia.RESTO_CANARIAS}>Resto Islas Canarias</option>
                      <option value={Residencia.CEUTA_MELILLA}>Ceuta y Melilla</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400 group-hover:text-ugt-red transition-colors">
                      <ChevronDown size={20} strokeWidth={2.5} />
                    </div>
                  </div>
                  {formData.residencia !== Residencia.NONE && formData.trienios > 0 && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-100 text-blue-900 text-sm rounded-2xl flex gap-3 items-start shadow-inner">
                      <div className="mt-0.5 bg-blue-100 p-1 rounded-full"><Info size={14} className="text-blue-600" /></div>
                      <p className="leading-snug font-medium">Se calcularán automáticamente los <strong>Trienios de Residencia</strong> correspondientes.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sección: Duración (Meses) */}
              <div className="soft-card p-6 rounded-[2rem]">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                     <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-ugt-light text-ugt-red">
                        <Calendar size={20} strokeWidth={2.5} />
                     </div>
                     <div>
                        <h3 className="font-bold text-gray-900 text-lg leading-none">Duración</h3>
                        <p className="text-xs text-gray-500 font-medium mt-1">Periodo a reclamar</p>
                     </div>
                  </div>
                  <div className="bg-ugt-light px-4 py-2 rounded-xl text-ugt-red font-black text-xl shadow-inner tabular-nums">
                      {formData.monthsPayable} <span className="text-xs font-bold opacity-70">Pagas</span>
                  </div>
                </div>
                <div className="px-2">
                    <input 
                      type="range" 
                      min="1" 
                      max="14" 
                      step="0.5"
                      value={formData.monthsPayable} 
                      onChange={(e) => setFormData({...formData, monthsPayable: Number(e.target.value)})}
                      className="w-full h-4 bg-gray-100 rounded-full appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ugt-red/20 shadow-inner"
                      style={{
                        backgroundImage: `linear-gradient(to right, #DA291C 0%, #DA291C ${(formData.monthsPayable/14)*100}%, #E5E7EB ${(formData.monthsPayable/14)*100}%, #E5E7EB 100%)`
                      }}
                    />
                    <style>{`
                      input[type=range]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        height: 28px;
                        width: 28px;
                        border-radius: 50%;
                        background: #ffffff;
                        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                        border: 2px solid #DA291C;
                        cursor: pointer;
                        margin-top: -12px; /* You need to specify a margin in Chrome, but in Firefox and IE it is automatic */
                      }
                      input[type=range]::-webkit-slider-runnable-track {
                        width: 100%;
                        height: 6px;
                        cursor: pointer;
                        background: transparent; /* managed by inline style */
                        border-radius: 9999px;
                      }
                    `}</style>
                    <div className="flex justify-between text-[10px] text-gray-400 font-bold mt-4 uppercase tracking-widest px-1">
                        <span>1 Mes</span>
                        <span>12 (Año Std)</span>
                        <span>14 (Completo)</span>
                    </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4 pb-4">
                <button
                    onClick={handleCalculate}
                    className="group w-full bg-gradient-to-r from-ugt-gradientStart to-ugt-gradientEnd hover:to-ugt-dark text-white font-black py-6 rounded-[2rem] text-xl shadow-glow transform hover:-translate-y-1 active:scale-[0.98] transition-all flex items-center justify-center gap-4 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity blur-md"></div>
                    <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                      <Calculator className="w-6 h-6 text-white" />
                    </div>
                    CALCULAR ATRASOS
                </button>
                <div className="flex justify-center items-center gap-2 mt-6 text-xs text-gray-400 font-medium opacity-80">
                    <ShieldCheck size={14} className="text-green-500" />
                    <span>Procesamiento 100% local y seguro</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <div className="flex flex-col items-center animate-fade-in-up pb-10">
            
            {/* The Ticket (Print Area) */}
            <div className="w-full max-w-md bg-white relative shadow-2xl mb-8 ticket-visual transform transition-all hover:scale-[1.01]" id="ticket-component">
                {/* Sawtooth Top */}
                <div className="w-full h-4 absolute top-0 left-0 ticket-tooth" style={{ transform: 'rotate(180deg)', top: '-10px' }}></div>
                
                {/* Header */}
                <div className="p-8 pb-6 text-center border-b-2 border-dashed border-gray-200 pt-10">
                  <div className="flex justify-center mb-6">
                      <div className="border-4 border-ugt-red rounded-full p-1.5 shadow-sm">
                         <div className="w-12 h-12 bg-ugt-red rounded-full flex items-center justify-center text-white font-black text-sm leading-none shadow-inner">
                           UGT
                         </div>
                      </div>
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase font-mono-ticket leading-none mb-3">INFORME DE<br/>ATRASOS</h2>
                  <div className="flex items-center justify-center gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase rounded-full tracking-wide">Tablas 2025</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase rounded-full tracking-wide">Subida 2,5%</span>
                  </div>
                </div>

                {/* Employee Info Grid */}
                <div className="bg-gray-50 p-6 text-xs font-mono border-b border-gray-200">
                  <div className="grid grid-cols-2 gap-y-4">
                      <div>
                        <span className="text-gray-400 block uppercase text-[10px] tracking-wide mb-1">Grupo</span>
                        <span className="font-bold text-gray-900 text-sm bg-white px-2 py-0.5 rounded border border-gray-200 shadow-sm">{formData.group}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-400 block uppercase text-[10px] tracking-wide mb-1">Categoría</span>
                        <span className="font-bold text-gray-900 text-sm">{formData.band} / N{formData.level}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block uppercase text-[10px] tracking-wide mb-1">Antigüedad</span>
                        <span className="font-bold text-gray-900 text-sm">{formData.trienios} Trienios</span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-400 block uppercase text-[10px] tracking-wide mb-1">Periodo</span>
                        <span className="font-bold text-gray-900 text-sm">{formData.monthsPayable} Pagas</span>
                      </div>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-6 space-y-1 relative z-10 bg-white">
                  <TicketRow label="Salario Base + Banda" amount={result.baseArrears} />
                  <TicketRow label={`Antigüedad (${formData.trienios})`} amount={result.trieniosArrears} />
                  <TicketRow label="Turnicidad" amount={result.turnicidadArrears} />
                  <TicketRow label="Irregularidad Horaria" amount={result.irregularidadArrears} />
                  <TicketRow label="Jornada Partida" amount={result.jornadaPartidaArrears} />
                  <TicketRow label="Especial Responsabilidad" amount={result.especialResponsabilidadArrears} />
                  <TicketRow label="Residencia" amount={result.residenciaArrears} />
                  <TicketRow label="Trienios Residencia" amount={result.trieniosResidenciaArrears} />

                  {/* Total */}
                  <div className="mt-8 pt-6 border-t-2 border-gray-900">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="font-black text-xl text-gray-900 tracking-tight">TOTAL</span>
                      <span className="font-black text-4xl text-ugt-red tracking-tight tabular-nums drop-shadow-sm">
                        {formatCurrency(result.totalArrears)}
                      </span>
                    </div>
                    <p className="text-right text-[10px] uppercase text-gray-400 font-bold tracking-wider">Bruto Estimado</p>
                  </div>
                </div>

                {/* Stamp Effect */}
                <div className="absolute bottom-24 right-8 opacity-[0.08] pointer-events-none transform -rotate-12 z-0 mix-blend-multiply">
                    <div className="border-[6px] border-ugt-red w-36 h-36 rounded-full flex items-center justify-center p-1">
                        <div className="border-2 border-ugt-red w-full h-full rounded-full flex items-center justify-center text-center">
                           <span className="font-black text-xl text-ugt-red uppercase leading-none tracking-tighter">UGT<br/>ESTIMADO<br/>2025</span>
                        </div>
                    </div>
                </div>
                
                {/* Sawtooth bottom */}
                <div className="w-full h-4 absolute bottom-0 left-0 ticket-tooth" style={{ bottom: '-10px' }}></div>
            </div>

            {/* Disclaimer Cards (No Print) */}
            <div className="w-full max-w-md space-y-4 no-print">
               <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl flex gap-4 shadow-sm items-start">
                 <div className="bg-amber-100 p-2 rounded-xl text-amber-600 shrink-0">
                    <AlertTriangle size={20} />
                 </div>
                 <div>
                   <h3 className="font-bold text-amber-900 text-sm uppercase mb-1">Importante</h3>
                   <p className="text-sm text-amber-800/80 leading-snug font-medium">
                     Este cálculo incluye solo tus conceptos fijos. Si has realizado <strong>horas extra, festivos o noches</strong>, te corresponde también el 2,5% de esos importes.
                   </p>
                 </div>
               </div>

               {/* Share & Print Buttons */}
               <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-500/20 transition-all active:scale-[0.98]"
                  >
                    <Share2 size={20} />
                    <span>Compartir</span>
                  </button>
                  <button 
                    onClick={handlePrint}
                    className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-2xl shadow-lg shadow-gray-900/20 transition-all active:scale-[0.98]"
                  >
                    <Printer size={20} />
                    <span>Descargar</span>
                  </button>
               </div>
            </div>

            {/* Actions */}
            <div className="w-full max-w-md mt-10 no-print">
              <button
                onClick={handleReset}
                className="w-full py-5 bg-white border border-gray-200 text-gray-500 font-bold rounded-2xl hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 transition-all flex items-center justify-center gap-3 shadow-soft"
              >
                <div className="bg-gray-100 p-1 rounded-lg"><X size={16} /></div>
                CALCULAR OTRA NÓMINA
              </button>
            </div>

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}