import React, { useState } from 'react';
import { Converter } from './components/Converter';
import { HistoryChart } from './components/HistoryChart';
import { NewsList } from './components/NewsList';

function App() {
  const [base, setBase] = useState('USD');
  const [target, setTarget] = useState('BRL');

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>GlobalFx</h1>
        <p className="text-muted">Conversor de Moedas Inteligente em Tempo Real</p>
      </header>

      <main className="grid-layout">
        <div className="flex-col gap-4">
          <Converter 
            base={base} 
            target={target} 
            setBase={setBase} 
            setTarget={setTarget} 
          />
          <NewsList currency={target} />
        </div>
        
        <div>
          <HistoryChart base={base} target={target} />
        </div>
      </main>
    </div>
  );
}

export default App;
