
import React, { useState, useEffect } from 'react';
import { Customer, Service, ServiceOption, AppConfig } from '../types';
import { exportToCSV, getServiceOptions, saveServiceOptions, getAppConfig, saveAppConfig } from '../utils/storage';

interface AdminViewProps {
  customers: Customer[];
  onAddCustomer: (customer: Customer) => void;
  onUpdateCustomer: (customer: Customer) => void;
  onDeleteCustomer: (id: string) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ 
  customers, 
  onAddCustomer, 
  onUpdateCustomer, 
  onDeleteCustomer 
}) => {
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  
  // Estados para Registro de Serviço
  const [recordingServiceCustomer, setRecordingServiceCustomer] = useState<Customer | null>(null);
  const [selectedServiceType, setSelectedServiceType] = useState('');
  const [serviceValue, setServiceValue] = useState('');
  
  // Estado para Visualização de Histórico
  const [viewingHistoryCustomer, setViewingHistoryCustomer] = useState<Customer | null>(null);
  
  // Estados para Gestão de Configurações
  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [appConfig, setAppConfig] = useState<AppConfig>({ appUrl: '' });
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [newServiceOptionName, setNewServiceOptionName] = useState('');

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setServiceOptions(getServiceOptions());
    setAppConfig(getAppConfig());
  }, []);

  const handleSaveServiceOptions = (newOptions: ServiceOption[]) => {
    setServiceOptions(newOptions);
    saveServiceOptions(newOptions);
  };

  const handleUpdateAppUrl = (url: string) => {
    const newConfig = { ...appConfig, appUrl: url };
    setAppConfig(newConfig);
    saveAppConfig(newConfig);
  };

  const handleAddServiceOption = () => {
    if (newServiceOptionName.trim()) {
      const updated = [...serviceOptions, { id: Math.random().toString(36).substr(2, 9), name: newServiceOptionName.trim() }];
      handleSaveServiceOptions(updated);
      setNewServiceOptionName('');
    }
  };

  const handleDeleteServiceOption = (id: string) => {
    handleSaveServiceOptions(serviceOptions.filter(o => o.id !== id));
  };

  const handleOpenCustomerModal = (customer?: Customer) => {
    const emptyCustomer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      whatsapp: '',
      vehicleModel: '',
      plate: '',
      birthDate: '',
      referralSource: '',
      phone: '',
      favoriteTeam: '',
      services: [],
      sealsCount: 0,
      isGoldAwarded: false,
      customMessage: ''
    };
    setEditingCustomer(customer ? { ...customer } : emptyCustomer);
    setIsCustomerModalOpen(true);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCustomer) {
      const existing = customers.find(c => c.id === editingCustomer.id);
      if (existing) {
        onUpdateCustomer(editingCustomer);
      } else {
        onAddCustomer(editingCustomer);
      }
      setIsCustomerModalOpen(false);
    }
  };

  const handleConfirmServiceRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (recordingServiceCustomer && selectedServiceType) {
      const newService: Service = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('pt-BR'),
        type: selectedServiceType,
        value: parseFloat(serviceValue) || 0
      };
      
      let newSeals = recordingServiceCustomer.sealsCount + 1;
      let newServices = [...recordingServiceCustomer.services, newService];
      
      if (newSeals > 10) {
        newSeals = 1;
      }

      onUpdateCustomer({
        ...recordingServiceCustomer,
        services: newServices,
        sealsCount: newSeals,
        isGoldAwarded: newSeals === 10
      });

      setRecordingServiceCustomer(null);
      setSelectedServiceType('');
      setServiceValue('');
    }
  };

  const sendInvite = (customer: Customer) => {
    const message = encodeURIComponent(
      `Olá ${customer.name.split(' ')[0]}! Aqui é do Lava Jato. 🚗✨\n\nAgora você pode acompanhar seus selos de fidelidade e ganhar prêmios direto pelo nosso app!\n\nAcesse seu cartão digital aqui: ${appConfig.appUrl}\n\nBasta pesquisar pela sua placa: *${customer.plate.toUpperCase()}*`
    );
    window.open(`https://wa.me/${customer.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header do Painel */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white uppercase tracking-tighter">Painel Gestor</h2>
          <p className="text-gray-500 text-sm">Controle de fidelidade e serviços</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <button 
            onClick={() => setIsConfigModalOpen(true)}
            className="flex-1 md:flex-none bg-black border border-gray-700 hover:border-[#fecb0a] text-gray-400 hover:text-[#fecb0a] font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>Configurações</span>
          </button>
          <button 
            onClick={() => exportToCSV(customers)}
            className="flex-1 md:flex-none bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-xl border border-gray-700 transition-all flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
            <span>Planilha</span>
          </button>
          <button 
            onClick={() => handleOpenCustomerModal()}
            className="flex-1 md:flex-none bg-[#fecb0a] hover:brightness-110 text-black font-black py-3 px-6 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(254,203,10,0.3)]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            <span>Novo Cliente</span>
          </button>
        </div>
      </div>

      <div className="bg-[#111111] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-gray-800 bg-[#1a1a1a]">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou placa..." 
              className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none pl-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#1a1a1a] text-gray-500 text-[10px] uppercase font-black tracking-widest">
              <tr>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Veículo</th>
                <th className="px-6 py-4 text-center">Progresso</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredCustomers.length > 0 ? filteredCustomers.map(customer => (
                <tr key={customer.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-white text-sm">{customer.name}</div>
                    <div className="text-gray-500 text-xs">{customer.whatsapp}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-white text-sm">{customer.vehicleModel}</div>
                    <div className="text-[#fecb0a] font-mono text-xs font-bold">{customer.plate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center">
                      <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden max-w-[100px] mb-1">
                        <div 
                          className={`h-full transition-all duration-500 ${customer.sealsCount === 10 ? 'bg-[#fecb0a]' : 'bg-white'}`}
                          style={{ width: `${(customer.sealsCount / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className={`text-[10px] font-black ${customer.sealsCount === 10 ? 'text-[#fecb0a]' : 'text-gray-600'}`}>
                        {customer.sealsCount}/10
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right space-x-1">
                    <button 
                      onClick={() => sendInvite(customer)}
                      className="bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white p-2.5 rounded-xl transition-all border border-[#25D366]/30"
                      title="Enviar Convite via WhatsApp"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </button>
                    <button 
                      onClick={() => setViewingHistoryCustomer(customer)}
                      className="bg-gray-800 text-gray-400 hover:text-white p-2.5 rounded-xl transition-all"
                      title="Ver Histórico"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </button>
                    <button 
                      onClick={() => setRecordingServiceCustomer(customer)}
                      className="bg-[#fecb0a] text-black hover:scale-105 p-2.5 rounded-xl transition-all shadow-lg"
                      title="Registrar Serviço e Adicionar Selo"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    </button>
                    <button 
                      onClick={() => handleOpenCustomerModal(customer)}
                      className="bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 p-2.5 rounded-xl transition-all"
                      title="Editar Dados"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                    </button>
                    <button 
                      onClick={() => onDeleteCustomer(customer.id)}
                      className="bg-red-900/10 text-red-500 hover:bg-red-500 hover:text-white p-2.5 rounded-xl transition-all"
                      title="Excluir Cliente"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center opacity-20">
                      <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                      <p className="font-bold uppercase tracking-widest text-sm">Nenhum cliente na base</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Histórico de Serviços */}
      {viewingHistoryCustomer && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-gray-800 w-full max-w-2xl rounded-3xl p-8 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Histórico de Serviços</h3>
                <p className="text-gray-500 text-sm">Cliente: <span className="text-[#fecb0a] font-bold">{viewingHistoryCustomer.name}</span></p>
              </div>
              <button onClick={() => setViewingHistoryCustomer(null)} className="text-gray-500 hover:text-white transition-colors">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
              {viewingHistoryCustomer.services && viewingHistoryCustomer.services.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="sticky top-0 bg-[#111111] text-[10px] uppercase font-black text-gray-600 tracking-widest border-b border-gray-800">
                    <tr>
                      <th className="py-3">Data</th>
                      <th className="py-3">Serviço</th>
                      <th className="py-3 text-right">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/50">
                    {viewingHistoryCustomer.services.map((service, idx) => (
                      <tr key={service.id || idx} className="text-sm">
                        <td className="py-4 text-gray-400">{service.date}</td>
                        <td className="py-4 text-white font-medium">{service.type}</td>
                        <td className="py-4 text-right text-[#fecb0a] font-mono font-bold">R$ {service.value.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="sticky bottom-0 bg-[#111111] border-t border-gray-800">
                    <tr>
                      <td colSpan={2} className="py-4 font-black uppercase text-xs text-gray-500">Total Acumulado</td>
                      <td className="py-4 text-right text-white font-black text-lg">
                        R$ {viewingHistoryCustomer.services.reduce((acc, s) => acc + (s.value || 0), 0).toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              ) : (
                <div className="py-20 text-center opacity-30">
                  <p className="font-bold uppercase tracking-widest">Sem serviços registrados</p>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => setViewingHistoryCustomer(null)}
              className="mt-6 w-full bg-gray-900 text-gray-400 py-4 rounded-2xl font-bold uppercase tracking-widest border border-gray-800 hover:text-white transition-all"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Modal de Cadastro/Edição de Cliente */}
      {isCustomerModalOpen && editingCustomer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111111] border border-gray-800 w-full max-w-2xl rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">
                {customers.some(c => c.id === editingCustomer.id) ? 'Editar Cadastro' : 'Novo Cliente'}
              </h3>
              <button onClick={() => setIsCustomerModalOpen(false)} className="text-gray-500 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <form onSubmit={handleSaveCustomer} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { label: 'Nome Completo', key: 'name', type: 'text' },
                { label: 'Whatsapp', key: 'whatsapp', type: 'text' },
                { label: 'Modelo do Veículo', key: 'vehicleModel', type: 'text' },
                { label: 'Placa', key: 'plate', type: 'text' },
                { label: 'Nascimento', key: 'birthDate', type: 'date' },
                { label: 'Como nos conheceu?', key: 'referralSource', type: 'text' },
                { label: 'Telefone Contato', key: 'phone', type: 'text' },
                { label: 'Time do Coração', key: 'favoriteTeam', type: 'text' },
              ].map(field => (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-[10px] uppercase font-black text-gray-500 tracking-wider ml-1">{field.label}</label>
                  <input 
                    required 
                    type={field.type} 
                    className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none transition-colors" 
                    value={(editingCustomer as any)[field.key]} 
                    onChange={e => setEditingCustomer({...editingCustomer, [field.key]: e.target.value})} 
                  />
                </div>
              ))}
              
              <div className="md:col-span-2 space-y-1.5 pt-2">
                <label className="text-[10px] uppercase font-black text-[#fecb0a] tracking-wider ml-1">Notificação em Texto (Aparece para o cliente)</label>
                <textarea 
                  placeholder="Ex: Feliz Aniversário! Temos um presente te esperando hoje."
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none transition-colors min-h-[80px]"
                  value={editingCustomer.customMessage || ''}
                  onChange={e => setEditingCustomer({...editingCustomer, customMessage: e.target.value})}
                />
              </div>
              
              <div className="md:col-span-2 pt-6 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsCustomerModalOpen(false)}
                  className="flex-1 bg-gray-900 border border-gray-800 text-gray-400 py-4 rounded-2xl font-bold uppercase tracking-widest hover:text-white transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-[#fecb0a] text-black py-4 rounded-2xl font-black uppercase tracking-widest hover:brightness-110 shadow-lg"
                >
                  Salvar Dados
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Configurações Gerais */}
      {isConfigModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-gray-800 w-full max-w-lg rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Configurações do Sistema</h3>
              <button onClick={() => setIsConfigModalOpen(false)} className="text-gray-500 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>

            <div className="space-y-8">
              {/* URL do APP */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-black text-[#fecb0a] tracking-widest ml-1">Link Oficial do Aplicativo</label>
                <input 
                  type="url" 
                  placeholder="Ex: https://github.com/ricklealmkt-bot/Guedes-Fidelidade" 
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none text-sm"
                  value={appConfig.appUrl}
                  onChange={e => handleUpdateAppUrl(e.target.value)}
                />
                <p className="text-[10px] text-gray-500 italic">Este link é utilizado para gerar os convites enviados aos clientes via WhatsApp.</p>
              </div>

              {/* Serviços */}
              <div className="space-y-4">
                <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Gerenciar Serviços</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Novo tipo de serviço..." 
                    className="flex-1 bg-black border border-gray-800 rounded-xl px-4 py-2 text-white focus:border-[#fecb0a] outline-none text-sm"
                    value={newServiceOptionName}
                    onChange={e => setNewServiceOptionName(e.target.value)}
                  />
                  <button 
                    onClick={handleAddServiceOption}
                    className="bg-[#fecb0a] text-black px-4 py-2 rounded-xl font-black text-sm uppercase"
                  >
                    Add
                  </button>
                </div>

                <div className="max-h-48 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  {serviceOptions.map(opt => (
                    <div key={opt.id} className="flex justify-between items-center bg-white/5 p-3 rounded-xl group border border-transparent hover:border-gray-700">
                      <span className="text-white text-sm font-medium">{opt.name}</span>
                      <button 
                        onClick={() => handleDeleteServiceOption(opt.id)}
                        className="text-gray-600 hover:text-red-500 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsConfigModalOpen(false)}
              className="mt-8 w-full bg-gray-900 text-gray-400 py-4 rounded-xl font-bold uppercase text-xs tracking-widest border border-gray-800 hover:text-white"
            >
              Concluir e Salvar
            </button>
          </div>
        </div>
      )}

      {/* Modal de Registro de Serviço (Adicionar Selo) */}
      {recordingServiceCustomer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-gray-800 w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in zoom-in-95">
            <h3 className="text-xl font-black text-white uppercase mb-2 tracking-tighter">Registrar Serviço</h3>
            <p className="text-gray-500 text-xs mb-6">Cliente: <span className="text-white font-bold">{recordingServiceCustomer.name}</span></p>
            
            <form onSubmit={handleConfirmServiceRecord} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Tipo de Serviço</label>
                <select 
                  required
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none"
                  value={selectedServiceType}
                  onChange={e => setSelectedServiceType(e.target.value)}
                >
                  <option value="">Selecione...</option>
                  {serviceOptions.map(opt => (
                    <option key={opt.id} value={opt.name}>{opt.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-gray-500 tracking-widest ml-1">Valor do Serviço (R$)</label>
                <input 
                  required
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-[#fecb0a] outline-none"
                  value={serviceValue}
                  onChange={e => setServiceValue(e.target.value)}
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setRecordingServiceCustomer(null)}
                  className="flex-1 bg-gray-900 text-gray-400 py-3 rounded-xl font-bold uppercase text-xs"
                >
                  Voltar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-[#fecb0a] text-black py-3 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg"
                >
                  Confirmar Selo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminView;
