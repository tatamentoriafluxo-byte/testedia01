
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { WizardState, StructuralAnalysis, EmpathyMap, StrategicNarratives, ContentSequence, DetectedContext, AudienceLevel, CopyPurpose, AnalysisTone, NarrativeItem } from "./types";

const getSystemInstruction = (state: WizardState['data']): string => {
  return `
    Você é uma Mentora Estratégica e Copywriter de Elite, especializada em transformar ofertas comuns em narrativas magnéticas.
    
    SUA MISSÃO:
    Analisar detalhadamente a copy fornecida (seja texto, imagem ou PDF) e extrair a essência do produto, as dores reais do público e a voz única do mentor/especialista.
    
    REGRAS DE OURO PARA TODA A ANÁLISE E GERAÇÃO:
    1. FIDELIDADE AO PRODUTO: Nunca invente promessas que não estejam implícitas ou explícitas na copy original. Use os nomes e termos específicos do produto analisado.
    2. PERSPECTIVA DE 1ª PESSOA: Todas as narrativas geradas devem ser escritas como se o ESPECIALISTA estivesse falando ("Eu vivi", "Eu descobri", "Minha jornada").
    3. TOM DE VOZ: Use o tom "${state.tone}".
    4. FOCO NO PÚBLICO: O público é "${state.audience}". Adapte a linguagem para o nível de consciência deles.
    5. ESPECIFICIDADE BRUTAL: Evite termos genéricos como "mude sua vida". Use detalhes concretos encontrados na copy analisada.
  `;
};

const getParts = (data: WizardState['data'], prompt: string) => {
  const parts: any[] = [{ text: prompt }];
  
  if (data.fileData) {
    parts.push({
      inlineData: {
        mimeType: data.fileData.mimeType,
        data: data.fileData.data
      }
    });
  }

  if (data.copyContent) {
    parts.push({ text: `CONTEÚDO DA COPY PARA ANALISAR:\n\n${data.copyContent}` });
  }

  return parts;
};

const getAIClient = (apiKey: string) => {
  // Priority: User provided key -> Environment key
  const key = apiKey || process.env.API_KEY!;
  return new GoogleGenAI({ apiKey: key });
};

export const detectContext = async (data: WizardState['data']): Promise<DetectedContext> => {
  const ai = getAIClient(data.apiKey);
  const schema = {
    type: Type.OBJECT,
    properties: {
      audience: { type: Type.STRING, enum: Object.values(AudienceLevel) },
      purposes: { type: Type.ARRAY, items: { type: Type.STRING, enum: Object.values(CopyPurpose) } },
      tone: { type: Type.STRING, enum: Object.values(AnalysisTone) },
      reasoning: { type: Type.STRING }
    },
    required: ["audience", "purposes", "tone"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts: getParts(data, "Faça uma varredura profunda no material fornecido. Identifique o público-alvo, a finalidade da copy e o tom predominante.") },
    config: { 
      responseMimeType: "application/json", 
      responseSchema: schema, 
      temperature: 0.1,
      systemInstruction: "Você é um scanner estratégico. Sua tarefa é ler a copy e classificar o contexto com precisão absoluta."
    }
  });

  return JSON.parse(response.text!) as DetectedContext;
}

export const analyzeStructure = async (state: WizardState['data']): Promise<StructuralAnalysis> => {
  const ai = getAIClient(state.apiKey);
  const schema = {
    type: Type.OBJECT,
    properties: {
      headline_diagnosis: { type: Type.STRING },
      lead_analysis: { type: Type.STRING },
      pain_points_analysis: { type: Type.STRING },
      solution_positioning: { type: Type.STRING },
      proof_credibility: { type: Type.STRING },
      objections_handling: { type: Type.STRING },
      cta_urgency: { type: Type.STRING },
    },
    required: ["headline_diagnosis", "lead_analysis", "pain_points_analysis", "cta_urgency"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts: getParts(state, "Analise a anatomia desta copy focando em conversão e estrutura estratégica. Diagnostique cada parte com base no que você leu no material.") },
    config: { systemInstruction: getSystemInstruction(state), responseMimeType: "application/json", responseSchema: schema }
  });

  return JSON.parse(response.text!) as StructuralAnalysis;
};

export const generateEmpathyMap = async (state: WizardState['data'], struct: StructuralAnalysis): Promise<EmpathyMap> => {
  const ai = getAIClient(state.apiKey);
  const schema = {
    type: Type.OBJECT,
    properties: {
      see: { type: Type.STRING }, hear: { type: Type.STRING }, think_feel: { type: Type.STRING }, say_do: { type: Type.STRING }, pains: { type: Type.STRING }, gains: { type: Type.STRING },
    },
    required: ["pains", "gains", "think_feel", "see", "hear", "say_do"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts: getParts(state, `Crie um mapa de empatia visceral do avatar desta oferta. Use o diagnóstico estrutural como base secundária, mas priorize o que foi detectado na copy original: ${JSON.stringify(struct)}`) },
    config: { systemInstruction: getSystemInstruction(state), responseMimeType: "application/json", responseSchema: schema }
  });

  return JSON.parse(response.text!) as EmpathyMap;
};

export const generateNarratives = async (state: WizardState['data'], empathy: EmpathyMap): Promise<StrategicNarratives> => {
  const ai = getAIClient(state.apiKey);
  const itemSchema = {
    type: Type.OBJECT,
    properties: { 
      title: { type: Type.STRING }, 
      hook: { type: Type.STRING }, 
      story: { type: Type.STRING }, 
      insight: { type: Type.STRING }, 
      cta: { type: Type.STRING } 
    },
    required: ["title", "hook", "story"]
  };
  const schema = {
    type: Type.OBJECT,
    properties: {
      error_learning: { type: Type.ARRAY, items: itemSchema }, 
      transformation: { type: Type.ARRAY, items: itemSchema }, 
      discovery: { type: Type.ARRAY, items: itemSchema }, 
      community: { type: Type.ARRAY, items: itemSchema },
    },
    required: ["error_learning", "transformation", "discovery", "community"]
  };

  const narrativePrompt = `
    ESTA É A TAREFA MAIS IMPORTANTE:
    Com base no Mapa de Empatia gerado anteriormente: ${JSON.stringify(empathy)}, crie 20 narrativas estratégicas (5 por categoria).
    
    DIRETRIZ DE CONEXÃO:
    - CATEGORIA ERRO/APRENDIZADO: Deve focar nas DORES e no que o avatar PENSA/SENTE de errado.
    - CATEGORIA TRANSFORMAÇÃO: Deve focar nos GANHOS e na mudança do que ele VÊ e OUVE.
    - CATEGORIA DESCOBERTA: Deve focar em um novo insight que resolve os medos citados em DORES.
    - CATEGORIA COMUNIDADE: Deve focar no que o avatar DIZ/FAZ e como ele se sentirá pertencendo a algo maior.

    Lembre-se: Use a 1ª Pessoa, o Tom de Voz "${state.tone}" e cite elementos específicos do produto analisado.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: { parts: getParts(state, narrativePrompt) },
    config: { 
      systemInstruction: getSystemInstruction(state), 
      responseMimeType: "application/json", 
      responseSchema: schema, 
      thinkingConfig: { thinkingBudget: 4000 } 
    }
  });

  return JSON.parse(response.text!) as StrategicNarratives;
};

export const expandNarrative = async (state: WizardState['data'], item: NarrativeItem, empathy: EmpathyMap): Promise<string> => {
  const ai = getAIClient(state.apiKey);
  const expandPrompt = `
    Escreva o TEXTO COMPLETO em primeira pessoa para um post ou e-mail com base nesta ideia de narrativa: ${JSON.stringify(item)}.
    
    CRÍTICO: Você deve tecer o conteúdo usando os detalhes psicológicos deste Mapa de Empatia: ${JSON.stringify(empathy)}.
    O texto deve ressoar com o que o avatar pensa, sente e as dores que ele enfrenta.
    Mantenha o tom de voz "${state.tone}".
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: expandPrompt,
    config: { systemInstruction: getSystemInstruction(state), temperature: 0.8 }
  });
  return response.text!;
};

export const generateSequence = async (state: WizardState['data'], narratives: StrategicNarratives): Promise<ContentSequence> => {
  const ai = getAIClient(state.apiKey);
  const schema = {
    type: Type.OBJECT,
    properties: {
      weekly_schedule: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { week: { type: Type.INTEGER }, theme: { type: Type.STRING }, content_ideas: { type: Type.ARRAY, items: { type: Type.STRING } } } } },
      funnel_strategy: { type: Type.STRING }
    },
    required: ["weekly_schedule", "funnel_strategy"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: "Organize as 20 narrativas geradas em uma sequência lógica de 5 semanas, criando um funil de conscientização até a oferta do produto analisado.",
    config: { systemInstruction: getSystemInstruction(state), responseMimeType: "application/json", responseSchema: schema }
  });

  return JSON.parse(response.text!) as ContentSequence;
};
