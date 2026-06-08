import React, { useState, useEffect } from 'react';
import { getCurrencies, getLatestRates } from '../api/frankfurter';
import { ArrowRightLeft } from 'lucide-react';
import { Loading } from './Loading';
import { ErrorMessage } from './ErrorMessage';

export const Converter = ({ base, target, setBase, setTarget }) => {
  const [currencies, setCurrencies] = useState({});
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [converting, setConverting] = useState(false);
  const [error, setError] = useState(null);

  // Fetch currency list once on mount
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const data = await getCurrencies();
        setCurrencies(data);
        setLoading(false);
      } catch (err) {
        setError("Erro ao carregar lista de moedas.");
        setLoading(false);
      }
    };
    fetchCurrencies();
  }, []);

  // Fetch conversion rate when amount, base, or target changes
  useEffect(() => {
    const fetchConversion = async () => {
      if (!amount || amount <= 0) {
        setConvertedAmount(0);
        return;
      }
      setConverting(true);
      setError(null);
      
      try {
        // Simple debounce inside useEffect using timeout
        const timeoutId = setTimeout(async () => {
          try {
            if (base === target) {
              setConvertedAmount(amount);
            } else {
              const data = await getLatestRates(base, target);
              const rate = data.rates[target];
              setConvertedAmount(amount * rate);
            }
          } catch(err) {
             setError("Erro ao converter valores.");
          } finally {
            setConverting(false);
          }
        }, 300);
        return () => clearTimeout(timeoutId);
      } catch (err) {
        setConverting(false);
      }
    };
    
    fetchConversion();
  }, [amount, base, target]);

  const handleSwap = () => {
    setBase(target);
    setTarget(base);
  };

  if (loading) return <Loading text="Carregando moedas..." />;
  if (error && Object.keys(currencies).length === 0) return <ErrorMessage message={error} />;

  return (
    <div className="glass-panel animate-fade-in flex-col gap-4">
      <h2 className="text-gradient" style={{ marginBottom: '16px' }}>Conversor de Moedas</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label className="text-sm text-muted mb-2" style={{ display: 'block' }}>Valor</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(Number(e.target.value))} 
            min="0"
            step="0.01"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
             <label className="text-sm text-muted mb-2" style={{ display: 'block' }}>De</label>
             <select value={base} onChange={(e) => setBase(e.target.value)}>
               {Object.entries(currencies).map(([code, name]) => (
                 <option key={code} value={code}>{code} - {name}</option>
               ))}
             </select>
          </div>
          
          <button 
             onClick={handleSwap}
             style={{
               background: 'var(--bg-tertiary)',
               border: '1px solid var(--border-color)',
               borderRadius: '50%',
               width: '40px',
               height: '40px',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               cursor: 'pointer',
               color: 'var(--accent-color)',
               marginBottom: '4px',
               flexShrink: 0
             }}
          >
            <ArrowRightLeft size={18} />
          </button>

          <div style={{ flex: 1 }}>
             <label className="text-sm text-muted mb-2" style={{ display: 'block' }}>Para</label>
             <select value={target} onChange={(e) => setTarget(e.target.value)}>
               {Object.entries(currencies).map(([code, name]) => (
                 <option key={code} value={code}>{code} - {name}</option>
               ))}
             </select>
          </div>
        </div>

        <div style={{ 
          marginTop: '16px', 
          padding: '24px', 
          background: 'var(--bg-tertiary)', 
          borderRadius: 'var(--border-radius)',
          textAlign: 'center'
        }}>
          {converting ? (
             <Loading text="Calculando..." />
          ) : error ? (
             <ErrorMessage message={error} />
          ) : (
             <>
               <div className="text-muted text-sm mb-2">{amount} {base} =</div>
               <div className="text-gradient" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                 {convertedAmount?.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {target}
               </div>
             </>
          )}
        </div>
      </div>
    </div>
  );
};
