
export interface Service {
  id: string;
  date: string;
  type: string;
  value: number;
}

export interface ServiceOption {
  id: string;
  name: string;
}

export interface AppConfig {
  appUrl: string;
}

export interface Customer {
  id: string;
  name: string;
  whatsapp: string;
  vehicleModel: string;
  plate: string;
  birthDate: string;
  referralSource: string;
  phone: string;
  favoriteTeam: string;
  services: Service[];
  sealsCount: number; // 0 to 10
  isGoldAwarded: boolean;
  customMessage?: string;
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN'
}

export interface GuedesTip {
  title: string;
  content: string;
}
