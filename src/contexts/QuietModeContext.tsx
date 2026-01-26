import React, { createContext, useContext, useState, ReactNode } from 'react';

interface QuietModeContextType {
  isQuietMode: boolean;
  toggleQuietMode: () => void;
}

const QuietModeContext = createContext<QuietModeContextType | undefined>(undefined);

export const QuietModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isQuietMode, setIsQuietMode] = useState(false);

  const toggleQuietMode = () => {
    setIsQuietMode(prev => !prev);
  };

  return (
    <QuietModeContext.Provider value={{ isQuietMode, toggleQuietMode }}>
      {children}
    </QuietModeContext.Provider>
  );
};

export const useQuietMode = () => {
  const context = useContext(QuietModeContext);
  if (context === undefined) {
    throw new Error('useQuietMode must be used within a QuietModeProvider');
  }
  return context;
};
