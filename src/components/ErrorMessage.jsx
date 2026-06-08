import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ErrorMessage = ({ message }) => {
  return (
    <div className="flex-center flex-col gap-4 animate-fade-in py-8 text-center">
      <AlertCircle size={40} color="#ef4444" />
      <p style={{ color: "#ef4444" }}>{message || "Ocorreu um erro inesperado."}</p>
    </div>
  );
};
