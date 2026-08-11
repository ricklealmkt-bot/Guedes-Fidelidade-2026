
import React, { useEffect, useState } from 'react';
import { fetchGuedesTip } from '../services/geminiService';
import { GuedesTip } from '../types';

const GuedesDicas: React.FC = () => {
  const [tip, setTip] = useState<GuedesTip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTip() {
      setLoading(true);
      const data = await fetchGuedesTip();
      setTip(data);
      setLoading(false);
    }
    loadTip();
  }, []);

  return (
    <section className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 my-8">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-[#fecb0a] rounded-full flex items-center justify-center text-black font-black">G</div>
        <h2 className="text-xl font-bold text-white uppercase tracking-tight">Guedes Dicas</h2>
      </div>
      
      {loading ? (
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-gray-800 rounded w-1/3"></div>
          <div className="h-4 bg-gray-800 rounded w-full"></div>
          <div className="h-4 bg-gray-800 rounded w-5/6"></div>
        </div>
      ) : (
        <div className="space-y-2">
          <h3 className="text-[#fecb0a] font-bold text-lg">{tip?.title}</h3>
          <p className="text-gray-400 leading-relaxed italic">
            "{tip?.content}"
          </p>
        </div>
      )}
    </section>
  );
};

export default GuedesDicas;
