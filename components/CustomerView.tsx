
import React, { useState, useEffect } from 'react';
import { Customer } from '../types';

interface CustomerViewProps {
  customers: Customer[];
}

const CustomerView: React.FC<CustomerViewProps> = ({ customers }) => {
  const [searchValue, setSearchValue] = useState('');
  const [foundCustomer, setFoundCustomer] = useState<Customer | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const searchClean = searchValue.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!searchClean) {
      setFoundCustomer(null);
      setHasSearched(false);
      return;
    }
    const result = customers.find(c => {
      const plateClean = c.plate.toLowerCase().replace(/[^a-z0-9]/g, '');
      const phoneClean = c.whatsapp.replace(/\D/g, '');
      const altPhoneClean = (c.phone || '').replace(/\D/g, '');
      return plateClean.includes(searchClean) || 
             phoneClean.includes(searchClean) || 
             altPhoneClean.includes(searchClean);
    });
    setFoundCustomer(result || null);
    setHasSearched(true);
  };

  const isTodayBirthday = (birthDateStr: string) => {
    if (!birthDateStr) return false;
    const today = new Date();
    const birthDate = new Date(birthDateStr);
    return today.getDate() === birthDate.getDate() && 
           today.getMonth() === birthDate.getMonth();
  };

  const renderSeals = (count: number) => {
    const seals = [];
    for (let i = 1; i <= 10; i++) {
      const isFilled = i <= count;
      const isGold = i === 10;
      
      seals.push(
        <div key={i} className="flex flex-col items-center">
          <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center transition-all ${
            isFilled 
              ? (isGold ? 'bg-[#fecb0a] border-[#fecb0a] text-black shadow-[0_0_15px_rgba(254,203,10,0.5)]' : 'bg-[#fecb0a] border-[#fecb0a] text-black')
              : 'border-gray-700 bg-transparent text-gray-700'
          }`}>
            {isGold ? (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ) : (
              <span className="font-bold text-lg">{i}</span>
            )}
          </div>
        </div>
      );
    }
    return seals;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-white mb-2 uppercase tracking-tighter">Guedes Fidelidade</h2>
        <p className="text-[#fecb0a] font-medium tracking-widest text-sm italic">ACOMPANHE SEU BRILHO EXCLUSIVO</p>
      </div>

      <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-2xl mb-8">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Sua placa ou whatsapp</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ex: QPS-8964 ou 31988887777"
                className="w-full bg-black border border-gray-700 rounded-2xl py-4 px-12 text-xl font-bold text-white focus:outline-none focus:border-[#fecb0a] transition-colors"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-gray-500">
            <span className="font-semibold">Exemplos rápidos:</span>
            {customers.slice(0, 3).map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSearchValue(c.plate);
                  setFoundCustomer(c);
                  setHasSearched(true);
                }}
                className="bg-black border border-gray-800 hover:border-[#fecb0a] hover:text-[#fecb0a] text-gray-300 px-2.5 py-1 rounded-lg transition-colors font-mono font-bold"
              >
                {c.plate} ({c.name.split(' ')[0]})
              </button>
            ))}
          </div>
          <button 
            type="submit"
            className="w-full bg-[#fecb0a] text-black py-4 rounded-2xl font-black text-lg uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg"
          >
            Visualizar meu cartão
          </button>
        </form>

        {hasSearched && !foundCustomer && (
          <div className="mt-8 p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-200 text-center">
            Cliente não encontrado. Verifique os dados ou solicite seu cadastro.
          </div>
        )}

        {foundCustomer && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            {/* Notificações Automáticas e Mensagens do Gestor */}
            <div className="space-y-3">
              {isTodayBirthday(foundCustomer.birthDate) && (
                <div className="bg-[#fecb0a]/10 border border-[#fecb0a] p-4 rounded-2xl flex items-center gap-4 animate-pulse">
                  <div className="text-2xl">🎂</div>
                  <div>
                    <h4 className="text-[#fecb0a] font-black uppercase text-xs">Feliz Aniversário, {foundCustomer.name.split(' ')[0]}!</h4>
                    <p className="text-gray-300 text-sm">O Guedes deseja muita saúde e brilho no seu caminho hoje!</p>
                  </div>
                </div>
              )}

              {foundCustomer.customMessage && (
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-start gap-4 shadow-xl">
                  <div className="bg-[#fecb0a] p-2 rounded-full text-black">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/></svg>
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] uppercase font-black text-gray-500 tracking-widest">Aviso Importante</span>
                    <p className="text-white text-base font-medium leading-tight mt-1">{foundCustomer.customMessage}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-800 pb-6 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">{foundCustomer.name}</h3>
                <p className="text-gray-500 font-medium">{foundCustomer.vehicleModel} • {foundCustomer.plate}</p>
              </div>
              <div className="bg-[#1a1a1a] px-4 py-2 rounded-xl border border-gray-800">
                <span className="text-gray-400 text-xs font-bold uppercase block">Selos Acumulados</span>
                <span className="text-2xl font-black text-[#fecb0a]">{foundCustomer.sealsCount} / 10</span>
              </div>
            </div>

            <div className="grid grid-cols-5 md:grid-cols-10 gap-4 justify-items-center">
              {renderSeals(foundCustomer.sealsCount)}
            </div>

            <div className="bg-[#1a1a1a] border border-gray-800 p-6 rounded-2xl flex items-center space-x-6">
              <div className="bg-black p-3 rounded-xl border border-gray-700">
                <svg className="w-8 h-8 text-[#fecb0a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0h-4" />
                </svg>
              </div>
              <div>
                <h4 className="text-[#fecb0a] font-bold uppercase tracking-tight text-sm">Premiação Exclusiva</h4>
                <p className="text-gray-400 text-sm">A cada 10 serviços, você ganha uma <span className="text-white font-bold">Geral Completa</span>. O brilho que seu carro merece!</p>
              </div>
            </div>
            
            {foundCustomer.sealsCount === 10 && (
              <div className="bg-[#fecb0a] text-black p-6 rounded-2xl text-center animate-bounce">
                <p className="text-xl font-black uppercase tracking-tighter">🎉 PARABÉNS! VOCÊ GANHOU SUA GERAL COMPLETA! 🎉</p>
                <p className="font-bold text-sm">Apresente este cartão no Guedes para retirar seu prêmio.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerView;
