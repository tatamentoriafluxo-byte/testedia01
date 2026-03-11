
// Input Types
export enum AudienceLevel {
  Iniciante = 'Iniciante',
  Intermediario = 'Intermediário',
  Avancado = 'Avançado'
}

export enum CopyPurpose {
  ProdutoProprio = 'Produto próprio',
  Servico = 'Serviço',
  Cliente = 'Cliente',
  Lancamento = 'Lançamento',
  Perpetuo = 'Perpétuo',
  LowTicket = 'Low ticket',
  HighTicket = 'High ticket'
}

export enum AnalysisTone {
  Mentora = 'Mentora estratégica',
  Amiga = 'Amiga íntima',
  Analista = 'Analista profunda',
  Mista = 'Mistura humana + estratégica'
}

export enum InputFormat {
  TextoCompleto = 'Texto completo',
  HeadlineSub = 'Headline + Subheadline',
  Blocos = 'Blocos separados',
  Link = 'Link da página'
}

export interface WizardState {
  step: number;
  data: {
    apiKey: string;
    audience: AudienceLevel;
    purposes: CopyPurpose[];
    tone: AnalysisTone;
    inputFormat: InputFormat[];
    copyContent: string;
    fileData?: {
      mimeType: string;
      data: string;
      fileName: string;
    };
  };
  results: {
    structural?: StructuralAnalysis;
    empathy?: EmpathyMap;
    narratives?: StrategicNarratives;
    sequence?: ContentSequence;
  };
}

export interface DetectedContext {
  audience: AudienceLevel;
  purposes: CopyPurpose[];
  tone: AnalysisTone;
  reasoning: string;
}

// Output Schemas (matching the prompt requirements)

export interface StructuralAnalysis {
  headline_diagnosis: string;
  lead_analysis: string;
  pain_points_analysis: string;
  solution_positioning: string;
  proof_credibility: string;
  objections_handling: string;
  cta_urgency: string;
}

export interface EmpathyMap {
  see: string;
  hear: string;
  think_feel: string;
  say_do: string;
  pains: string;
  gains: string;
}

export interface NarrativeItem {
  title: string;
  hook: string;
  story: string;
  insight: string;
  cta: string;
  full_content?: string; // Stores the generated full story text
}

export interface StrategicNarratives {
  error_learning: NarrativeItem[];
  transformation: NarrativeItem[];
  discovery: NarrativeItem[];
  community: NarrativeItem[];
}

export interface ContentSequence {
  weekly_schedule: Array<{
    week: number;
    theme: string;
    content_ideas: string[];
  }>;
  funnel_strategy: string;
}
