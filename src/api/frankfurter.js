import axios from 'axios';

const FRANKFURTER_URL = 'https://api.frankfurter.dev/v1';

export const getCurrencies = async () => {
  const response = await axios.get(`${FRANKFURTER_URL}/currencies`);
  return response.data;
};

export const getLatestRates = async (base, target) => {
  if (base === target) return { rates: { [target]: 1 } };
  const response = await axios.get(`${FRANKFURTER_URL}/latest`, {
    params: {
      base: base,
      symbols: target
    }
  });
  return response.data;
};

export const getHistoricalRates = async (base, target, days = 30) => {
  if (base === target) return [];
  
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - days);
  
  const formatDate = (date) => date.toISOString().split('T')[0];
  
  const response = await axios.get(`${FRANKFURTER_URL}/${formatDate(start)}..${formatDate(end)}`, {
    params: {
      base: base,
      symbols: target
    }
  });
  
  const rates = response.data.rates;
  // Convert object of objects to array of objects for Recharts
  // e.g., { "2023-01-01": { USD: 1.05 } } -> [ { date: "2023-01-01", rate: 1.05 } ]
  return Object.keys(rates).map(date => ({
    date,
    rate: rates[date][target]
  }));
};
