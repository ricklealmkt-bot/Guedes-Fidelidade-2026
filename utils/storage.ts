
import { Customer, ServiceOption, AppConfig } from '../types';

const STORAGE_KEY = 'guedes_fidelidade_data';
const SERVICES_KEY = 'guedes_fidelidade_services';
const CONFIG_KEY = 'guedes_fidelidade_config';

const DEFAULT_APP_URL = 'https://github.com/ricklealmkt-bot/Guedes-Fidelidade';

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    name: 'Carlos Silva',
    whatsapp: '31988887777',
    vehicleModel: 'Honda Civic',
    plate: 'QPS-8964',
    birthDate: '1990-05-15',
    referralSource: 'Instagram',
    phone: '31988887777',
    favoriteTeam: 'Atlético-MG',
    services: [
      { id: 's1', date: '10/01/2026', type: 'Lavagem Simples', value: 50 },
      { id: 's2', date: '01/02/2026', type: 'Geral Completa', value: 120 },
      { id: 's3', date: '20/02/2026', type: 'Polimento', value: 250 }
    ],
    sealsCount: 3,
    isGoldAwarded: false,
    customMessage: 'Bem-vindo ao Guedes Fidelidade! Seu próximo selo garante desconto especial.'
  },
  {
    id: 'c2',
    name: 'Ana Oliveira',
    whatsapp: '31977776666',
    vehicleModel: 'Jeep Compass',
    plate: 'ABC-1234',
    birthDate: '1988-11-20',
    referralSource: 'Indicação de Amigo',
    phone: '31977776666',
    favoriteTeam: 'Cruzeiro',
    services: [
      { id: 's4', date: '05/01/2026', type: 'Geral Completa', value: 130 }
    ],
    sealsCount: 9,
    isGoldAwarded: false,
    customMessage: 'Falta apenas 1 selo para ganhar sua Geral Completa grátis!'
  }
];

export const saveCustomers = (customers: Customer[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (e) {
    console.error('Erro ao salvar clientes:', e);
  }
};

export const getCustomers = (): Customer[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Erro ao ler clientes do localStorage:', e);
  }
  saveCustomers(INITIAL_CUSTOMERS);
  return INITIAL_CUSTOMERS;
};

export const saveServiceOptions = (options: ServiceOption[]) => {
  try {
    localStorage.setItem(SERVICES_KEY, JSON.stringify(options));
  } catch (e) {
    console.error('Erro ao salvar serviços:', e);
  }
};

export const getServiceOptions = (): ServiceOption[] => {
  try {
    const data = localStorage.getItem(SERVICES_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Erro ao ler opções de serviço:', e);
  }
  
  return [
    { id: '1', name: 'Lavagem Simples' },
    { id: '2', name: 'Geral Completa' },
    { id: '3', name: 'Polimento' },
    { id: '4', name: 'Martelinho de Ouro' },
    { id: '5', name: 'Higienização Interna' }
  ];
};

export const saveAppConfig = (config: AppConfig) => {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Erro ao salvar config:', e);
  }
};

export const getAppConfig = (): AppConfig => {
  try {
    const data = localStorage.getItem(CONFIG_KEY);
    if (data) {
      const config = JSON.parse(data);
      if (config && config.appUrl && !config.appUrl.includes('Guedes-Fidelidade-2026')) {
        return config;
      }
    }
  } catch (e) {
    console.error('Erro ao ler config:', e);
  }
  return { appUrl: DEFAULT_APP_URL };
};

export const exportToCSV = (customers: Customer[]) => {
  try {
    const headers = [
      "ID", "Nome", "WhatsApp", "Modelo", "Placa", "Nascimento", "Origem", "Telefone", "Time", "Selos", "Total Servicos", "Valor Total Gasto"
    ];
    
    const rows = customers.map(c => {
      const totalSpent = (c.services || []).reduce((acc, s) => acc + (s.value || 0), 0);
      return [
        `"${c.id}"`,
        `"${c.name}"`,
        `"${c.whatsapp}"`,
        `"${c.vehicleModel}"`,
        `"${c.plate}"`,
        `"${c.birthDate}"`,
        `"${c.referralSource}"`,
        `"${c.phone}"`,
        `"${c.favoriteTeam}"`,
        c.sealsCount,
        (c.services || []).length,
        totalSpent.toFixed(2)
      ];
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `guedes_fidelidade_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (e) {
    console.error('Erro ao exportar CSV:', e);
  }
};
