import axios from 'axios';

// Using GNews API for this example
const GNEWS_URL = 'https://gnews.io/api/v4/search';
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const getNewsForCurrency = async (currencyCode) => {
  if (!API_KEY || API_KEY === 'your_gnews_or_newsapi_key_here') {
    // Return mock data if no key is provided so UI doesn't break entirely for demo
    console.warn("No GNews API key provided. Using mock data.");
    return [
      {
        title: `Mock News: Economic shifts affect ${currencyCode} value`,
        source: { name: "Mock Economy Daily" },
        url: "#",
        publishedAt: new Date().toISOString()
      },
      {
        title: `Mock News: Market analysts predict trends for ${currencyCode}`,
        source: { name: "Finance Mock Weekly" },
        url: "#",
        publishedAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
  }

  // Map currency codes to some relevant search terms
  const query = `${currencyCode} economy OR currency`;
  
  try {
    const response = await axios.get(GNEWS_URL, {
      params: {
        q: query,
        lang: 'pt',
        max: 5,
        token: API_KEY
      }
    });
    return response.data.articles;
  } catch (error) {
    console.error("Error fetching news:", error);
    throw new Error("Não foi possível carregar as notícias. Verifique sua chave de API.");
  }
};
