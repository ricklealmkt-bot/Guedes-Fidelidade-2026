import { GuedesTip } from '../types';

export async function fetchGuedesTip(): Promise<GuedesTip> {
  try {
    const response = await fetch('/api/dica');
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching tip:', error);
    return {
      title: 'Dica do Guedes',
      content: 'Mantenha seu carro limpo regularmente para preservar o brilho da pintura e proteger o verniz!'
    };
  }
}
