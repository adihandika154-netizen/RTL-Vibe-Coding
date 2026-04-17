import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Phone } from '@/data/phones';

interface CompareContextType {
  selectedPhones: Phone[];
  addPhone: (phone: Phone) => void;
  removePhone: (id: string) => void;
  clearPhones: () => void;
};

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare must be used within CompareProvider');
  }
  return context;
};

interface CompareProviderProps {
  children: ReactNode;
};

export const CompareProvider: React.FC<CompareProviderProps> = ({ children }) => {
  const [selectedPhones, setSelectedPhones] = useState<Phone[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('comparePhones');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Phone[];
        // Validate parsed data
        const validPhones = parsed.filter((p): p is Phone => 
          p && typeof p === 'object' && 
          typeof p.id === 'string' && 
          typeof p.name === 'string' && 
          typeof p.price === 'number'
        );
        setSelectedPhones(validPhones);
      } catch {
        console.warn('Invalid comparePhones data in localStorage');
        localStorage.removeItem('comparePhones');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('comparePhones', JSON.stringify(selectedPhones));
  }, [selectedPhones]);

  const addPhone = (phone: Phone) => {
    if (selectedPhones.length >= 3 || selectedPhones.some(p => p.id === phone.id)) return;
    setSelectedPhones(prev => [...prev, phone]);
  };

  const removePhone = (id: string) => {
    setSelectedPhones(prev => prev.filter(p => p.id !== id));
  };

  const clearPhones = () => setSelectedPhones([]);

  return (
    <CompareContext.Provider value={{ selectedPhones, addPhone, removePhone, clearPhones }}>
      {children}
    </CompareContext.Provider>
  );
};

