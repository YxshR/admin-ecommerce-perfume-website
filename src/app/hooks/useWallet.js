import { useState, useEffect } from 'react';
import { BrowserProvider } from 'ethers';

export const useWallet = () => {
  const [account, setAccount] = useState(null);
  const [network, setNetwork] = useState(null);
  const [provider, setProvider] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask.');
      return;
    }

    const ethProvider = new BrowserProvider(window.ethereum);
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });

    const signer = await ethProvider.getSigner();
    const address = await signer.getAddress();
    const net = await ethProvider.getNetwork();

    setAccount(address);
    setNetwork(net.name);
    setProvider(ethProvider);
  };

  useEffect(() => {
    if (!window.ethereum) return;

    window.ethereum.on('accountsChanged', (accounts) => {
      setAccount(accounts[0] || null);
    });

    window.ethereum.on('chainChanged', () => {
      window.location.reload();
    });
  }, []);

  return { account, network, provider, connectWallet };
};
