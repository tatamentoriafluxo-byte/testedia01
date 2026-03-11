
import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { 
  ArrowRight, 
  CheckCircle, 
  ChevronRight, 
  Loader2, 
  FileText, 
  BrainCircuit, 
  Heart, 
  BookOpen, 
  Calendar,
  AlertCircle,
  Menu,
  ChevronLeft,
  Sun,
  Moon,
  Home,
  Settings,
  Sparkles,
  Upload,
  X,
  File,
  ImageIcon,
  Eye,
  Ear,
  MessageSquare,
  PenTool,
  Download,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Printer,
  MousePointer2,
  Key,
  EyeOff,
  ExternalLink,
  Target,
  Zap,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { 
  WizardState, 
  AudienceLevel, 
  CopyPurpose, 
  AnalysisTone, 
  InputFormat, 
  StructuralAnalysis,
  EmpathyMap,
  StrategicNarratives,
  ContentSequence,
  NarrativeItem
} from './types';
import * as GeminiService from './geminiService';

// --- Components ---

const LoadingOverlay = ({ message }: { message: string }) => (
  <div className="absolute inset-0 bg-white/90 dark:bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
    <div className="relative mb-8">
      <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
      <Loader2 className="w-16 h-16 text-indigo-600 animate-spin relative z-10" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{message}</h3>
    <p className="text-slate-500 dark:text-slate-400 max-w-sm">Nossa IA está lendo cada detalhe da sua oferta para criar uma estratégia sob medida.</p>
    <div className="mt-8 w-48 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
      <div className="h-full bg-indigo-600 animate-[loading_2s_ease-in-out_infinite]"></div>
    </div>
  </div>
);

const SectionHeader = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
    <div className="flex items-center gap-4 mb-3">
      <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{title}</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{description}</p>
      </div>
    </div>
  </div>
);

interface CardProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
  active?: boolean;
}

const Card: React.FC<CardProps> = ({ title, children, className = "", id, active }) => (
  <div 
    id={id}
    className={`
      bg-white dark:bg-slate-900 rounded-2xl border shadow-sm overflow-hidden transition-all duration-500
      ${active 
        ? 'border-indigo-500 ring-4 ring-indigo-500/10 shadow-xl scale-[1.01]' 
        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}
      ${className}
    `}
  >
    {title && (
      <div className="bg-slate-50 dark:bg-slate-800/50 px-8 py-5 border-b border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
          {title}
        </h3>
      </div>
    )}
    <div className="p-8">
      {children}
    </div>
  </div>
);

const AnalysisBox = ({ label, content, icon: Icon }: { label: string, content: string, icon?: any }) => (
  <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-6 border border-slate-200 dark:border-slate-800 group hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-colors">
    <div className="flex items-center gap-2 mb-3">
      {Icon && <Icon className="w-4 h-4 text-indigo-500" />}
      <h4 className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em]">{label}</h4>
    </div>
    <p className="text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap text-sm">{content}</p>
  </div>
);

// --- Layout Components ---

const Sidebar = ({ isOpen, toggle, isDark, toggleTheme }: { 
  isOpen: boolean, 
  toggle: () => void, 
  isDark: boolean, 
  toggleTheme: () => void
}) => {
  return (
    <aside className={`
      fixed left-0 top-0 h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 
      transition-all duration-500 z-50 flex flex-col shadow-2xl
      ${isOpen ? 'w-72' : 'w-24'}
    `}>
      <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 h-24">
        <div className={`flex items-center gap-4 overflow-hidden ${!isOpen && 'justify-center w-full'}`}>
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white p-2.5 rounded-xl flex-shrink-0 shadow-lg shadow-indigo-200 dark:shadow-none">
            <BrainCircuit size={24} />
          </div>
          {isOpen && (
            <div className="flex flex-col">
              <span className="font-black text-slate-900 dark:text-white whitespace-nowrap leading-tight">CopyAuditor</span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Intelligence</span>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <button className={`flex items-center gap-4 p-4 rounded-xl w-full transition-all group hover:bg-slate-50 dark:hover:bg-slate-900 ${!isOpen && 'justify-center'}`}>
          <Home size={22} className="text-slate-400 group-hover:text-indigo-600" />
          {isOpen && <span className="font-semibold text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">Dashboard</span>}
        </button>
        <button className={`flex items-center gap-4 p-4 rounded-xl w-full transition-all bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 ${!isOpen && 'justify-center'}`}>
          <Zap size={22} />
          {isOpen && <span className="font-bold">Nova Análise</span>}
        </button>
        <button className={`flex items-center gap-4 p-4 rounded-xl w-full transition-all group hover:bg-slate-50 dark:hover:bg-slate-900 ${!isOpen && 'justify-center'}`}>
          <BookOpen size={22} className="text-slate-400 group-hover:text-indigo-600" />
          {isOpen && <span className="font-semibold text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">Biblioteca</span>}
        </button>
      </nav>

      <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <button onClick={toggleTheme} className={`flex items-center gap-4 p-4 rounded-xl w-full transition-all hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 ${!isOpen && 'justify-center'}`}>
           {isDark ? <Sun size={22} /> : <Moon size={22} />}
           {isOpen && <span className="font-bold">{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button onClick={toggle} className="w-full flex justify-center p-4 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl text-indigo-600 transition-all">
           {isOpen ? <ChevronLeft size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </aside>
  );
};

// --- Empathy Diagram Component ---

const EmpathyDiagramSVG = ({ onHover, activeSection, data }: { onHover: (section: string | null) => void, activeSection: string | null, data?: EmpathyMap }) => {
  const cx = 200;
  const cy = 200;
  const r = 130;
  
  const nodes = [
    { id: 'think_feel', label: 'Pensar & Sentir', icon: BrainCircuit, angle: 270, color: '#ec4899' },
    { id: 'see', label: 'Ver', icon: Eye, angle: 30, color: '#3b82f6' },
    { id: 'hear', label: 'Ouvir', icon: Ear, angle: 150, color: '#a855f7' },
    { id: 'say_do', label: 'Falar & Fazer', icon: MessageSquare, angle: 90, color: '#14b8a6' },
    { id: 'pains', label: 'Dores', icon: AlertCircle, angle: 210, color: '#ef4444' },
    { id: 'gains', label: 'Ganhos', icon: Sparkles, angle: 330, color: '#22c55e' },
  ];

  const getPos = (angle: number, radius: number) => {
    const rad = (angle * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const activeNode = nodes.find(n => n.id === activeSection);
  const activeContent = activeSection && data ? (data as any)[activeSection] : null;

  return (
    <div className="relative w-full max-w-[500px] mx-auto my-12 select-none group">
       {activeSection && activeContent && (
         <div className="absolute z-30 top-[-60px] left-1/2 -translate-x-1/2 w-72 md:w-96 bg-white dark:bg-slate-900 shadow-2xl rounded-2xl p-6 border-2 border-indigo-500 animate-in fade-in zoom-in duration-300 pointer-events-none">
           <div className="flex items-center gap-3 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
             {activeNode && <activeNode.icon size={20} style={{ color: activeNode.color }} />}
             <span className="font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white">{activeNode?.label}</span>
           </div>
           <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{activeContent}</p>
           <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-slate-900 border-r-2 border-b-2 border-indigo-500 rotate-45"></div>
         </div>
       )}
      <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
        <defs>
          <radialGradient id="centralGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r + 40} fill="url(#centralGlow)" />
        <g className="text-slate-200 dark:text-slate-800">
           <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" opacity="0.5" />
           {nodes.map(node => {
             const pos = getPos(node.angle, r);
             return <line key={`line-${node.id}`} x1={cx} y1={cy} x2={pos.x} y2={pos.y} stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" />;
           })}
        </g>
        {nodes.map(node => {
          const pos = getPos(node.angle, r);
          const isActive = activeSection === node.id;
          return (
            <line key={node.id} x1={cx} y1={cy} x2={pos.x} y2={pos.y} stroke={isActive ? node.color : 'transparent'} strokeWidth={4} strokeLinecap="round" className={`transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
          );
        })}
        <circle r={45} cx={cx} cy={cy} fill="white" className="dark:fill-slate-800 shadow-xl" />
        <foreignObject x={cx-25} y={cy-25} width="50" height="50">
           <div className="flex items-center justify-center w-full h-full">
             <Target className="w-10 h-10 text-indigo-600 animate-pulse" />
           </div>
        </foreignObject>
        {nodes.map(node => {
          const pos = getPos(node.angle, r);
          const isActive = activeSection === node.id;
          return (
            <g key={node.id} transform={`translate(${pos.x}, ${pos.y})`} onMouseEnter={() => onHover(node.id)} onMouseLeave={() => onHover(null)} className="cursor-pointer">
              <circle r={isActive ? 42 : 34} fill={isActive ? node.color : 'white'} className={`transition-all duration-500 dark:fill-slate-800 stroke-[3] shadow-lg ${isActive ? 'stroke-white dark:stroke-slate-900 scale-110' : 'stroke-slate-100 dark:stroke-slate-800'}`} />
              <foreignObject x="-15" y="-15" width="30" height="30" className="pointer-events-none">
                 <div className="flex items-center justify-center w-full h-full">
                   <node.icon size={24} style={{ color: isActive ? 'white' : node.color }} />
                 </div>
              </foreignObject>
              <text y={isActive ? 55 : 50} textAnchor="middle" className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${isActive ? 'fill-indigo-600 dark:fill-indigo-400' : 'fill-slate-400 opacity-50'}`}>
                {node.label.split(' & ')[0]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  
  const [state, setState] = useState<WizardState>({
    step: 1,
    data: {
      apiKey: '',
      audience: AudienceLevel.Intermediario,
      purposes: [],
      tone: AnalysisTone.Mista,
      inputFormat: [InputFormat.TextoCompleto],
      copyContent: ''
    },
    results: {}
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [expandingStoryId, setExpandingStoryId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [highlightedEmpathySection, setHighlightedEmpathySection] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setState(prev => ({ ...prev, step: prev.step + 1 }));
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
       reader.onload = (e) => {
         const base64 = (e.target?.result as string).split(',')[1];
         setState(prev => ({ ...prev, data: { ...prev.data, fileData: { mimeType: file.type, data: base64, fileName: file.name } } }));
       };
       reader.readAsDataURL(file);
    } else {
       reader.onload = (e) => {
         setState(prev => ({ ...prev, data: { ...prev.data, copyContent: e.target?.result as string } }));
       };
       reader.readAsText(file);
    }
  };

  const runContextDetection = async () => {
    if (!state.data.apiKey) {
      setError("Por favor, insira sua Gemini API Key no campo acima para prosseguir.");
      return;
    }
    if (!state.data.fileData && state.data.copyContent.length < 50) {
      setError("Por favor, cole sua copy ou anexe um arquivo (PDF/Imagem) para que possamos analisar seu produto.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    try {
      const detected = await GeminiService.detectContext(state.data);
      setState(prev => ({
        ...prev,
        data: { ...prev.data, ...detected },
        step: 2
      }));
    } catch (e: any) {
      setError("Erro de Análise: " + (e.message || "Não foi possível processar o material. Verifique sua chave API e tente novamente."));
    } finally {
      setIsProcessing(false);
    }
  };

  // Automated step progression
  useEffect(() => {
    if (state.step === 3 && !state.results.structural && !isProcessing) runStructural();
    if (state.step === 4 && !state.results.empathy && !isProcessing) runEmpathy();
    if (state.step === 5 && !state.results.narratives && !isProcessing) runNarratives();
    if (state.step === 6 && !state.results.sequence && !isProcessing) runSequence();
  }, [state.step]);

  const runStructural = async () => {
    setIsProcessing(true);
    try {
      const res = await GeminiService.analyzeStructure(state.data);
      setState(prev => ({ ...prev, results: { ...prev.results, structural: res } }));
    } catch (e: any) { setError(e.message); } finally { setIsProcessing(false); }
  };

  const runEmpathy = async () => {
    setIsProcessing(true);
    try {
      const res = await GeminiService.generateEmpathyMap(state.data, state.results.structural!);
      setState(prev => ({ ...prev, results: { ...prev.results, empathy: res } }));
    } catch (e: any) { setError(e.message); } finally { setIsProcessing(false); }
  };

  const runNarratives = async () => {
    setIsProcessing(true);
    try {
      const res = await GeminiService.generateNarratives(state.data, state.results.empathy!);
      setState(prev => ({ ...prev, results: { ...prev.results, narratives: res } }));
    } catch (e: any) { setError(e.message); } finally { setIsProcessing(false); }
  };

  const runSequence = async () => {
    setIsProcessing(true);
    try {
      const res = await GeminiService.generateSequence(state.data, state.results.narratives!);
      setState(prev => ({ ...prev, results: { ...prev.results, sequence: res } }));
    } catch (e: any) { setError(e.message); } finally { setIsProcessing(false); }
  };

  const handleExpandStory = async (category: keyof StrategicNarratives, index: number, item: NarrativeItem) => {
    setExpandingStoryId(`${category}-${index}`);
    try {
      const fullText = await GeminiService.expandNarrative(state.data, item, state.results.empathy!);
      setState(prev => {
        const narrs = { ...prev.results.narratives! };
        narrs[category][index] = { ...item, full_content: fullText };
        return { ...prev, results: { ...prev.results, narratives: narrs } };
      });
    } finally { setExpandingStoryId(null); }
  };

  const handleDownloadPDF = async () => {
    const canvas = await html2canvas(reportRef.current!, { scale: 2 });
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    pdf.save(`Blueprint-${state.data.audience}.pdf`);
  };

  return (
    <div className={`flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-100 selection:text-indigo-900`}>
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(!isSidebarOpen)} 
        isDark={isDarkMode} 
        toggleTheme={() => { setIsDarkMode(!isDarkMode); document.documentElement.classList.toggle('dark'); }}
      />
      
      <div className={`flex-1 flex flex-col transition-all duration-500 ${isSidebarOpen ? 'ml-72' : 'ml-24'}`}>
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b p-6 flex justify-between items-center sticky top-0 z-40 h-24">
           <div className="flex items-center gap-3">
             <ShieldCheck size={20} className="text-indigo-600" />
             <div className="flex flex-col">
               <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Status da Conexão</span>
               <span className="text-sm font-bold text-green-600 flex items-center gap-1.5">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                 Inteligência Ativa
               </span>
             </div>
           </div>
           
           <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                    {i}
                  </div>
                ))}
             </div>
             <span className="text-xs font-bold text-slate-500">Última análise: hoje</span>
           </div>
        </header>

        <main className="flex-1 p-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto pb-20">
            {isProcessing && <LoadingOverlay message="Analisando material fornecido..." />}
            
            {state.step === 1 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* API Key Access Section */}
                <div className="animate-in fade-in slide-in-from-top-4 duration-500 delay-150">
                   <div className="bg-gradient-to-br from-slate-900 to-indigo-950 dark:from-indigo-950 dark:to-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <Lock size={120} className="text-white" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                           <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md border border-white/20">
                             <Key size={20} className="text-indigo-300" />
                           </div>
                           <h3 className="text-white font-black text-xs uppercase tracking-[0.2em]">Configuração de Acesso</h3>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-6">Chave de API do Gemini</h2>
                        
                        <div className="relative max-w-2xl">
                          <input 
                            type={showApiKey ? "text" : "password"}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pr-14 text-indigo-100 placeholder:text-white/20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-mono text-sm backdrop-blur-sm"
                            placeholder="Cole sua Gemini API Key aqui..."
                            value={state.data.apiKey}
                            onChange={e => setState(p => ({...p, data: {...p.data, apiKey: e.target.value}}))}
                          />
                          <button 
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors p-2"
                          >
                            {showApiKey ? <EyeOff size={20}/> : <Eye size={20}/>}
                          </button>
                        </div>
                        
                        <div className="mt-6 flex items-center gap-2">
                           <ExternalLink size={14} className="text-indigo-400" />
                           <span className="text-xs text-indigo-300 font-medium">Não tem uma chave? <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-bold">Obtenha gratuitamente no Google AI Studio</a></span>
                        </div>
                      </div>
                   </div>
                </div>

                <SectionHeader 
                  icon={FileText} 
                  title="Análise de Oferta" 
                  description="Carregue sua página de vendas para transformá-la em uma máquina de narrativas." 
                />
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <Card title="Texto da Página">
                       <textarea 
                        className="w-full h-80 p-6 border-none rounded-xl bg-slate-50 dark:bg-slate-950 font-medium text-base outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 dark:text-slate-300 transition-all" 
                        placeholder="Cole o texto da sua página de vendas, VSL ou anúncios aqui..." 
                        value={state.data.copyContent} 
                        onChange={e => setState(p => ({...p, data: {...p.data, copyContent: e.target.value}}))} 
                       />
                       <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
                         <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase mb-1">Upload de Arquivo</span>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,image/*,.txt" />
                            <button 
                              onClick={() => fileInputRef.current?.click()} 
                              className={`text-sm font-bold flex items-center gap-2 transition-colors ${state.data.fileData ? 'text-green-600' : 'text-slate-500 hover:text-indigo-600'}`}
                            >
                              {state.data.fileData ? <CheckCircle size={18}/> : <Upload size={18}/>}
                              {state.data.fileData ? state.data.fileData.fileName : "Anexar PDF ou Imagem"}
                            </button>
                         </div>
                         <button 
                            onClick={runContextDetection} 
                            disabled={!state.data.apiKey}
                            className={`px-10 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-xl ${!state.data.apiKey ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-indigo-500/20'}`}
                         >
                           GERAR DIAGNÓSTICO <ArrowRight size={20}/>
                         </button>
                       </div>
                    </Card>
                    {error && <div className="p-5 bg-red-50 dark:bg-red-900/10 text-red-600 border border-red-100 dark:border-red-900/30 rounded-2xl text-sm font-bold flex gap-3 items-center"><AlertCircle size={20}/> {error}</div>}
                  </div>
                  
                  <div className="space-y-6">
                    <Card className="bg-indigo-600 text-white border-none shadow-indigo-200">
                       <h4 className="font-black text-xs uppercase tracking-widest mb-4 opacity-80">Como funciona?</h4>
                       <ul className="space-y-4">
                         {[
                           { t: "Varredura", d: "Lemos sua copy para entender seu produto." },
                           { t: "Diagnóstico", d: "Analisamos blocos de conversão." },
                           { t: "Empatia", d: "Mapeamos o psicológico do cliente." },
                           { t: "Narrativas", d: "Geramos 20 histórias irresistíveis." }
                         ].map((item, i) => (
                           <li key={i} className="flex gap-3">
                             <div className="w-6 h-6 rounded-full bg-white/20 flex-shrink-0 flex items-center justify-center text-xs font-bold">{i+1}</div>
                             <div>
                               <p className="font-bold text-sm">{item.t}</p>
                               <p className="text-xs opacity-70 leading-relaxed">{item.d}</p>
                             </div>
                           </li>
                         ))}
                       </ul>
                    </Card>
                    
                    {state.data.fileData && (
                      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border dark:border-slate-800 animate-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] font-black text-slate-400 uppercase">Arquivo Anexado</span>
                          <button onClick={() => setState(p => ({...p, data: {...p.data, fileData: undefined}}))} className="text-red-500 hover:bg-red-50 p-1 rounded">
                            <X size={14} />
                          </button>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                          {state.data.fileData.mimeType.includes('image') ? <ImageIcon className="text-indigo-500" /> : <File className="text-indigo-500" />}
                          <span className="text-xs font-bold truncate max-w-[150px]">{state.data.fileData.fileName}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {state.step === 2 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                 <SectionHeader icon={BrainCircuit} title="Confirmar Contexto" description="Validamos a essência da sua oferta. Ajuste conforme necessário." />
                 <Card title="Parâmetros de Análise">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Público-Alvo Detectado</label>
                        <select className="w-full p-4 border-2 rounded-xl bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800 focus:border-indigo-500 transition-all font-bold outline-none" value={state.data.audience} onChange={e => setState(p => ({...p, data: {...p.data, audience: e.target.value as AudienceLevel}}))}>
                          {Object.values(AudienceLevel).map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <p className="text-xs text-slate-500">Nível de consciência ideal para esta oferta.</p>
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Tom da Estratégia</label>
                        <select className="w-full p-4 border-2 rounded-xl bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800 focus:border-indigo-500 transition-all font-bold outline-none" value={state.data.tone} onChange={e => setState(p => ({...p, data: {...p.data, tone: e.target.value as AnalysisTone}}))}>
                          {Object.values(AnalysisTone).map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <p className="text-xs text-slate-500">Como a Mentora se comunicará nas histórias.</p>
                      </div>
                    </div>
                    <div className="mt-12 flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-8">
                      <button onClick={() => setState(p => ({...p, step: 1}))} className="text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">Voltar e Editar</button>
                      <button onClick={handleNext} className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-indigo-500/20 flex items-center gap-3">
                        CONFIRMAR DIAGNÓSTICO <ArrowRight size={20}/>
                      </button>
                    </div>
                 </Card>
              </div>
            )}

            {state.step === 3 && state.results.structural && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                <SectionHeader icon={ShieldCheck} title="Diagnóstico de Conversão" description="Análise técnica fria sobre os elementos persuasivos da sua página." />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <AnalysisBox label="Headline & Promessa" content={state.results.structural.headline_diagnosis} icon={Sparkles} />
                   <AnalysisBox label="Gancho (Lead)" content={state.results.structural.lead_analysis} icon={Zap} />
                   <AnalysisBox label="Pontos de Dor" content={state.results.structural.pain_points_analysis} icon={AlertCircle} />
                   <AnalysisBox label="Chamada para Ação" content={state.results.structural.cta_urgency} icon={Target} />
                </div>
                <div className="flex justify-end pt-8">
                  <button onClick={handleNext} className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:scale-105 shadow-2xl transition-all">
                    VER MAPA DE EMPATIA <ArrowRight size={22}/>
                  </button>
                </div>
              </div>
            )}

            {state.step === 4 && state.results.empathy && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                 <SectionHeader icon={Heart} title="Mapa de Empatia" description="Entramos na mente do seu avatar para entender o que ele realmente sente." />
                 <EmpathyDiagramSVG activeSection={highlightedEmpathySection} onHover={setHighlightedEmpathySection} data={state.results.empathy} />
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card active={highlightedEmpathySection === 'pains'} className="bg-red-50/50 dark:bg-red-900/5 border-red-100 dark:border-red-900/20 group">
                      <div className="flex items-center gap-3 mb-4">
                        <AlertCircle className="text-red-600" />
                        <h4 className="font-black text-sm uppercase tracking-widest text-red-700">Medos e Obstáculos</h4>
                      </div>
                      <p className="text-sm text-red-900/80 dark:text-red-200 leading-relaxed font-medium">{state.results.empathy.pains}</p>
                    </Card>
                    <Card active={highlightedEmpathySection === 'gains'} className="bg-green-50/50 dark:bg-green-900/5 border-green-100 dark:border-green-900/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Sparkles className="text-green-600" />
                        <h4 className="font-black text-sm uppercase tracking-widest text-green-700">Desejos e Aspirações</h4>
                      </div>
                      <p className="text-sm text-green-900/80 dark:text-green-200 leading-relaxed font-medium">{state.results.empathy.gains}</p>
                    </Card>
                 </div>
                 
                 <div className="flex justify-end pt-8">
                  <button onClick={handleNext} className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:scale-105 shadow-2xl transition-all uppercase tracking-widest">
                    Gerar 20 Narrativas <ArrowRight size={22}/>
                  </button>
                 </div>
              </div>
            )}

            {state.step === 5 && state.results.narratives && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                 <SectionHeader icon={BookOpen} title="Blueprint de Narrativas" description="20 histórias curadas para humanizar sua marca e vender sem parecer venda." />
                 
                 <div className="grid grid-cols-1 gap-12">
                   {(Object.entries(state.results.narratives) as [keyof StrategicNarratives, NarrativeItem[]][]).map(([key, items]) => (
                      <div key={key} className="space-y-6">
                         <div className="flex items-center gap-4">
                           <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                             {key === 'error_learning' ? 'Erros & Aprendizados' : 
                              key === 'transformation' ? 'Transformação' : 
                              key === 'discovery' ? 'Descoberta' : 'Comunidade'}
                           </h3>
                           <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1"></div>
                         </div>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {items.map((item, idx) => (
                               <Card key={idx} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all border-l-4 border-l-indigo-600">
                                  <div className="flex justify-between items-center mb-4">
                                     <h4 className="font-black text-indigo-600 text-sm uppercase tracking-wider">{item.title}</h4>
                                     <span className="text-[10px] bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 px-2 py-1 rounded-full font-bold">#{idx+1}</span>
                                  </div>
                                  <div className="mb-4 p-4 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Hook Sugerido</span>
                                    <p className="text-sm italic font-bold text-indigo-900 dark:text-indigo-200 leading-snug">"{item.hook}"</p>
                                  </div>
                                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed line-clamp-3">{item.story}</p>
                                  
                                  {item.full_content ? (
                                     <div className="mt-4 p-6 bg-white dark:bg-slate-950 rounded-xl border-2 border-slate-100 dark:border-slate-800 text-sm whitespace-pre-wrap font-medium leading-relaxed animate-in slide-in-from-top-4 shadow-inner">
                                        {item.full_content}
                                     </div>
                                  ) : (
                                     <button 
                                        onClick={() => handleExpandStory(key, idx, item)} 
                                        className="w-full py-4 rounded-xl border-2 border-indigo-600 text-indigo-600 font-black text-xs uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-3 group/btn"
                                     >
                                        {expandingStoryId === `${key}-${idx}` ? <Loader2 size={16} className="animate-spin" /> : <PenTool size={16} className="group-hover/btn:rotate-12 transition-transform" />}
                                        {expandingStoryId === `${key}-${idx}` ? "Aguarde..." : "Gerar Texto Completo"}
                                     </button>
                                  )}
                               </Card>
                            ))}
                         </div>
                      </div>
                   ))}
                 </div>

                 <div className="flex justify-end pt-12">
                  <button onClick={handleNext} className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:scale-105 shadow-2xl transition-all uppercase tracking-widest">
                    Sequência Editorial <ArrowRight size={22}/>
                  </button>
                 </div>
              </div>
            )}

            {state.step === 6 && state.results.sequence && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                 <SectionHeader icon={Calendar} title="Sequência Editorial" description="Seu calendário de 35 dias pronto para execução imediata." />
                 
                 <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 border-none text-white shadow-2xl">
                   <div className="flex items-center gap-3 mb-4">
                     <Target className="text-white/80" />
                     <h4 className="font-black text-xs uppercase tracking-widest opacity-80">Visão Geral do Funil</h4>
                   </div>
                   <p className="text-lg leading-relaxed font-medium text-white/90 italic">{state.results.sequence.funnel_strategy}</p>
                 </Card>

                 <div className="grid grid-cols-1 gap-8">
                    {state.results.sequence.weekly_schedule.map(w => (
                       <Card key={w.week} title={`Semana ${w.week}: ${w.theme}`} className="hover:scale-[1.01]">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                             {w.content_ideas.map((id, i) => (
                               <div key={i} className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-4">
                                 <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center text-xs font-black shadow-lg shadow-indigo-200">
                                   {i+1}
                                 </div>
                                 <span className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-snug">{id}</span>
                               </div>
                             ))}
                          </div>
                       </Card>
                    ))}
                 </div>

                 <div className="flex flex-col md:flex-row gap-6 justify-between items-center mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
                   <button onClick={() => window.location.reload()} className="text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900 dark:hover:text-white transition-colors">Nova Estratégia</button>
                   <button 
                    onClick={handleDownloadPDF} 
                    className="bg-indigo-600 text-white px-12 py-6 rounded-3xl font-black flex items-center justify-center gap-4 shadow-2xl shadow-indigo-500/30 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all text-xl"
                   >
                    <Printer size={28}/> BAIXAR BLUEPRINT PDF
                   </button>
                 </div>
              </div>
            )}
          </div>
        </main>
        
        {/* PDF Export Template */}
        <div ref={reportRef} className="absolute left-[-9999px] bg-white text-slate-900 p-20 w-[210mm] pdf-content">
           <div className="flex justify-between items-center mb-10 pb-6 border-b-4 border-indigo-600">
              <div>
                <h1 className="text-4xl font-black text-indigo-950 uppercase tracking-tighter">CopyAuditor Blueprint</h1>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Relatório Estratégico de Narrativas</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400">GERADO EM</p>
                <p className="font-black text-indigo-600">{new Date().toLocaleDateString()}</p>
              </div>
           </div>
           
           <div className="mb-10">
              <h2 className="text-xl font-black uppercase tracking-widest mb-6 text-indigo-900 flex items-center gap-2">
                <div className="w-2 h-6 bg-indigo-600"></div> Contexto da Oferta
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="card">
                  <h3>Público-Alvo</h3>
                  <p>{state.data.audience}</p>
                </div>
                <div className="card">
                  <h3>Tom de Voz</h3>
                  <p>{state.data.tone}</p>
                </div>
              </div>
           </div>

           {state.results.structural && (
             <div className="mb-10">
               <h2 className="text-xl font-black uppercase tracking-widest mb-6 text-indigo-900 flex items-center gap-2">
                <div className="w-2 h-6 bg-indigo-600"></div> Diagnóstico Estrutural
               </h2>
               <div className="space-y-4">
                 <div className="card"><h3>Headline</h3><p>{state.results.structural.headline_diagnosis}</p></div>
                 <div className="card"><h3>Lead/Gancho</h3><p>{state.results.structural.lead_analysis}</p></div>
                 <div className="card"><h3>Dores do Avatar</h3><p>{state.results.structural.pain_points_analysis}</p></div>
               </div>
             </div>
           )}

           {state.results.empathy && (
             <div className="mb-10">
               <h2 className="text-xl font-black uppercase tracking-widest mb-6 text-indigo-900 flex items-center gap-2">
                <div className="w-2 h-6 bg-indigo-600"></div> Mapa de Empatia
               </h2>
               <div className="grid grid-cols-2 gap-4">
                 <div className="card"><h3>Dores (Medos)</h3><p>{state.results.empathy.pains}</p></div>
                 <div className="card"><h3>Ganhos (Desejos)</h3><p>{state.results.empathy.gains}</p></div>
               </div>
             </div>
           )}
           
           <div className="mt-20 text-center pt-10 border-t">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Este documento contém estratégias proprietárias geradas por IA.</p>
           </div>
        </div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
