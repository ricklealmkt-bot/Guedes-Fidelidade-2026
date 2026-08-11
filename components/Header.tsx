
import React from 'react';
import { UserRole } from '../types';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ currentRole, onRoleChange }) => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between p-4 bg-black border-b border-gray-800 sticky top-0 z-50 shadow-2xl gap-3">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-[#fecb0a] flex items-center justify-center text-black font-black text-lg shadow-[0_0_12px_rgba(254,203,10,0.5)]">
          G
        </div>
        <div>
          <h1 className="text-base font-black text-white uppercase tracking-tight leading-none">
            Guedes Lava Jato
          </h1>
          <p className="text-[10px] text-[#fecb0a] font-bold uppercase tracking-widest mt-0.5">
            Estética Automotiva
          </p>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="flex bg-[#121212] p-1.5 rounded-full border border-gray-800 shadow-inner relative z-50">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRoleChange(UserRole.CUSTOMER);
          }}
          className={`px-5 py-2 rounded-full text-xs font-black transition-all duration-300 uppercase tracking-widest cursor-pointer select-none ${
            currentRole === UserRole.CUSTOMER 
              ? 'bg-[#fecb0a] text-black shadow-lg scale-105' 
              : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
          }`}
        >
          Cliente
        </button>
        <button
          id="btn-gestor"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRoleChange(UserRole.ADMIN);
          }}
          className={`px-5 py-2 rounded-full text-xs font-black transition-all duration-300 uppercase tracking-widest cursor-pointer select-none relative z-50 ${
            currentRole === UserRole.ADMIN 
              ? 'bg-[#fecb0a] text-black shadow-lg scale-105' 
              : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
          }`}
        >
          Gestor
        </button>
      </div>
    </header>
  );
};

export default Header;
