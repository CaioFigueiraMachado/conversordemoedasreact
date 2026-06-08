import React, { useState, useEffect } from 'react';
import { getHistoricalRates } from '../api/frankfurter';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Loading } from './Loading';
import { ErrorMessage } from './ErrorMessage';

const CustomTooltip = ({ active, payload, label, targetCurrency }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        padding: '12px',
        borderRadius: '8px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <p className="text-sm text-muted mb-2">{label}</p>
        <p className="text-accent font-bold">
          1 Base = {payload[0].value} {targetCurrency}
        </p>
      </div>
    );
  }
  return null;
};

export const HistoryChart = ({ base, target }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const historyData = await getHistoricalRates(base, target, 30);
        setData(historyData);
      } catch (err) {
        setError("Não foi possível carregar o histórico do gráfico.");
      } finally {
        setLoading(false);
      }
    };

    if (base !== target) {
      fetchData();
    } else {
      setData([]);
      setLoading(false);
    }
  }, [base, target]);

  return (
    <div className="glass-panel animate-fade-in flex-col" style={{ height: '100%' }}>
      <h3 className="text-gradient mb-4">Variação (Últimos 30 Dias)</h3>
      
      <div style={{ width: '100%', height: '300px', marginTop: '16px' }}>
        {loading ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Loading text="Carregando gráfico..." />
          </div>
        ) : error ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ErrorMessage message={error} />
          </div>
        ) : base === target ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p className="text-muted">Selecione moedas diferentes para visualizar o histórico.</p>
          </div>
        ) : data.length === 0 ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <p className="text-muted">Sem dados históricos disponíveis.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-secondary)" 
                fontSize={12}
                tickFormatter={(tick) => {
                  const d = new Date(tick);
                  return `${d.getDate()}/${d.getMonth()+1}`;
                }}
                tickMargin={10}
              />
              <YAxis 
                stroke="var(--text-secondary)" 
                fontSize={12} 
                domain={['auto', 'auto']}
                tickFormatter={(val) => val.toFixed(2)}
              />
              <Tooltip content={<CustomTooltip targetCurrency={target} />} />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="var(--accent-color)" 
                strokeWidth={3}
                dot={{ r: 0 }}
                activeDot={{ r: 6, fill: "var(--accent-color)", stroke: "var(--bg-primary)", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
