
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomerView from './components/CustomerView';
import AdminView from './components/AdminView';
import GuedesDicas from './components/GuedesDicas';
import { UserRole, Customer } from './types';
import { getCustomers, saveCustomers } from './utils/storage';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  useEffect(() => {
    setCustomers(getCustomers());
  }, []);

  useEffect(() => {
    saveCustomers(customers);
  }, [customers]);

  const handleAddCustomer = (newCustomer: Customer) => {
    setCustomers(prev => [...prev, newCustomer]);
  };

  const handleUpdateCustomer = (updatedCustomer: Customer) => {
    setCustomers(prev => prev.map(c => c.id === updatedCustomer.id ? updatedCustomer : c));
  };

  const handleDeleteCustomer = (id: string) => {
    if (confirm("Deseja realmente excluir este cliente? Toda a jornada de fidelidade será perdida.")) {
      setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleRoleChange = (newRole: UserRole) => {
    if (newRole === UserRole.ADMIN && !isAdminAuthenticated) {
      setShowPasswordModal(true);
      setPasswordInput('');
      setPasswordError(false);
    } else {
      setRole(newRole);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "FideliGuedes26#") {
      setIsAdminAuthenticated(true);
      setRole(UserRole.ADMIN);
      setShowPasswordModal(false);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans selection:bg-[#fecb0a] selection:text-black">
      <Header currentRole={role} onRoleChange={handleRoleChange} />
      
      <main className="flex-grow relative">
        {role === UserRole.CUSTOMER ? (
          <>
            <CustomerView customers={customers} />
            <div className="max-w-4xl mx-auto px-4 pb-12">
              <GuedesDicas />
            </div>
          </>
        ) : (
          <AdminView 
            customers={customers} 
            onAddCustomer={handleAddCustomer}
            onUpdateCustomer={handleUpdateCustomer}
            onDeleteCustomer={handleDeleteCustomer}
          />
        )}

        {/* Modal de Senha para Gestor */}
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-[#111111] border border-gray-800 w-full max-w-sm rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-[#fecb0a] rounded-full flex items-center justify-center text-black mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Acesso Restrito</h3>
                <p className="text-gray-500 text-sm mt-1">Identifique-se para continuar</p>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <input 
                  autoFocus
                  type="password"
                  placeholder="Senha do Gestor"
                  className={`w-full bg-black border ${passwordError ? 'border-red-500' : 'border-gray-700'} rounded-2xl py-3 px-4 text-white text-center focus:outline-none focus:border-[#fecb0a] transition-colors`}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                />
                {passwordError && (
                  <p className="text-red-500 text-xs text-center font-bold animate-bounce">Senha incorreta!</p>
                )}
                <div className="flex flex-col gap-2 pt-2">
                  <button 
                    type="submit"
                    className="w-full bg-[#fecb0a] text-black py-3 rounded-2xl font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg"
                  >
                    Entrar
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="w-full bg-transparent text-gray-500 py-2 rounded-xl text-xs font-bold uppercase hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
