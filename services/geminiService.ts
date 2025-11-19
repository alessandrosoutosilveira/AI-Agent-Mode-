import { GoogleGenAI, Type } from "@google/genai";
import { OrchestratorResponse } from '../types';

// We use Gemini to DEMONSTRATE the "Agent Logic" described in the presentation.
// It takes raw text and converts it into the routing JSON.

export const simulateAgentOrchestration = async (userInput: string): Promise<OrchestratorResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    Você é o "Agente Orquestrador" de uma agência de marketing.
    Sua função é analisar o pedido do usuário, identificar o cliente, a tarefa e decidir para qual "Assistant" especializado enviar.
    
    Assistentes Disponíveis:
    - assistant_social (Criação de posts, pautas para redes sociais)
    - assistant_seo (Blogs, otimização, keywords)
    - assistant_cliente (Informações específicas do cliente, tom de voz, benchmark específico)
    - assistant_copy (Copywriting geral, emails)
    - assistant_media (Gestão de tráfego, ads)
    - assistant_analytics (Análise de dados, GA4, Relatórios)
    - assistant_review (Revisão, dar notas, feedback)
    - assistant_tendencias (Benchmark, trendspotting)

    Clientes Conhecidos: POSITIVO VAIO, SAMSUNG, COCA-COLA, NIKE. (Se não citado, infira ou deixe genérico).

    Retorne SEMPRE e APENAS um JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userInput,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destino: { type: Type.STRING, description: "O ID do assistente escolhido (ex: assistant_social)" },
            tarefa: { type: Type.STRING, description: "O tipo de tarefa (ex: pauta_e_conteudo, analise_dados)" },
            cliente: { type: Type.STRING, description: "Nome do cliente identificado" },
            briefing: { type: Type.STRING, description: "Resumo claro do pedido" },
            contextos_necessarios: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Lista de contextos que o Make precisa buscar (ex: links_internos, json_ga4)" 
            }
          },
          required: ["destino", "tarefa", "briefing"]
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as OrchestratorResponse;
    }
    throw new Error("Empty response from Gemini");

  } catch (error) {
    console.error("Simulation failed:", error);
    // Fallback mock for demo purposes if API fails or quota exceeded
    return {
      destino: "assistant_social",
      tarefa: "fallback_demo_mode",
      cliente: "DETECTED_CLIENT",
      briefing: userInput,
      contextos_necessarios: ["fallback_context"]
    };
  }
};
