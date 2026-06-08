import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loading = ({ text = "Carregando..." }) => {
  return (
    <div className="flex-center flex-col gap-4 animate-fade-in py-8">
      <Loader2 className="spinner" size={40} color="var(--accent-color)" />
      <p className="text-muted">{text}</p>
    </div>
  );
};
