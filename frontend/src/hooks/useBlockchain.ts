import { useState, useEffect } from 'react';
import { walletApi } from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  return { user, loading, logout };
};

export const useBlockchain = (address: string | undefined) => {
  const [balance, setBalance] = useState<number>(0);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBlockchainData = async () => {
    if (!address) return;
    setLoading(true);
    try {
      const [balanceRes, historyRes] = await Promise.all([
        walletApi.getBalance(address),
        walletApi.getHistory(address),
      ]);
      setBalance(balanceRes.data.balance);
      setHistory(historyRes.data.transactions);
    } catch (error) {
      console.error('Blockchain data fetch failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlockchainData();
    const interval = setInterval(fetchBlockchainData, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, [address]);

  return { balance, history, loading, refresh: fetchBlockchainData };
};
