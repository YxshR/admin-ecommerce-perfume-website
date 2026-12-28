'use client'; // if using Next 13+ App Router
import React, { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';

const WalletConnect = () => {
  const { account, network, connectWallet, disconnectWallet } = useWallet();
  const [txStatus, setTxStatus] = useState('idle');

  const simulateTx = async () => {
    setTxStatus('pending');
    try {
      await new Promise((res) => setTimeout(res, 2000));
      setTxStatus('success');
    } catch {
      setTxStatus('error');
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md w-fit">
      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Account: {account}</p>
          <p>Network: {network}</p>
          <button onClick={disconnectWallet}>Disconnect</button>
          <button onClick={simulateTx}>Simulate Transaction</button>
        </>
      )}

      {txStatus === 'pending' && <p>⏳ Confirm in wallet...</p>}
      {txStatus === 'success' && <p>✅ Minted!</p>}
      {txStatus === 'error' && <p>❌ Transaction failed.</p>}
    </div>
  );
};

export default WalletConnect;
