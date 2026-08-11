
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "";

export async function fetchGuedesTip() {
  if (!API_KEY) return { title: "Dica do Guedes", content: "Mantenha seu carro sempre limpo para preservar a pintura e valorizar seu patrimônio!" };

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Gere uma dica curta e persuasiva para clientes de um lava jato sobre a importância de manter o carro limpo e protegido (detalhamento automotivo, polimento, etc). Responda em formato JSON com 'title' e 'content'.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "content"]
        }
      }
    });

    const json = JSON.parse(response.text || "{}");
    return json;
  } catch (error) {
    console.error("Error fetching tip:", error);
    return { 
      title: "Dica de Brilho", 
      content: "A limpeza regular previne a oxidação da pintura causada por resíduos urbanos e poluição." 
    };
  }
}
