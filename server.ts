import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// API route for Guedes Tip
app.get('/api/dica', async (_req, res) => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';

  const fallbackTip = {
    title: 'Dica do Guedes',
    content: 'Mantenha seu carro limpo regularmente para preservar o brilho da pintura e proteger o verniz contra impurezas e radiação solar!'
  };

  if (!apiKey) {
    return res.json(fallbackTip);
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: 'Gere uma dica curta e persuasiva em português para clientes de um lava jato / estética automotiva sobre a importância de manter o carro limpo e protegido (detalhamento automotivo, polimento, cera, etc). Responda em formato JSON com "title" e "content".',
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ['title', 'content']
        }
      }
    });

    if (response.text) {
      try {
        const json = JSON.parse(response.text.trim());
        if (json && json.title && json.content) {
          return res.json(json);
        }
      } catch (parseError) {
        console.error('Error parsing Gemini tip JSON:', parseError);
      }
    }

    res.json(fallbackTip);
  } catch (error: any) {
    console.error('Gemini API Error in server route:', error?.message || error);
    res.json(fallbackTip);
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
