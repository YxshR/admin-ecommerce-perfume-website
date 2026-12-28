'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '../../hooks/useWallet';

const PaymentOptionPage = () => {
  const router = useRouter();
  const [orderId, setOrderId] = useState<string | null>(null);
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');

  const { account, network, connectWallet } = useWallet();

  useEffect(() => {
    const storedOrderId = sessionStorage.getItem('checkout_order_id');
    if (!storedOrderId) {
      alert('No order found. Redirecting to cart.');
      router.push('/cart');
    } else {
      setOrderId(storedOrderId);
    }
  }, [router]);

  const handlePayment = async (method: string) => {
    if (method === 'Crypto') {
      if (!account) {
        await connectWallet();
      }

      if (account) {
        setTxStatus('pending');

        try {
          // Simulate crypto tx or call backend to initiate one
          await new Promise((resolve) => setTimeout(resolve, 2000)); // fake tx delay
          setTxStatus('success');
          alert(`✅ Crypto payment successful for Order ID: ${orderId}`);
          // router.push(`/checkout/success?orderId=${orderId}`);
        } catch {
          setTxStatus('error');
          alert('❌ Transaction failed.');
        }
      }
    } else {
      alert(`Selected payment method: ${method}\nOrder ID: ${orderId}`);
      // router.push(`/checkout/payment/${method}?orderId=${orderId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-md shadow-lg w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4 text-center">Select Payment Method</h1>

        <div className="space-y-4">
          {['razorpay', 'upi', 'cod'].map((m) => (
            <button
              key={m}
              onClick={() => handlePayment(m)}
              className="w-full py-3 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 capitalize"
            >
              Pay with {m}
            </button>
          ))}

          <button
            onClick={() => handlePayment('Crypto')}
            className="w-full py-3 px-4 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
          >
            {account ? `Pay with Crypto (${account.slice(0, 6)}...${account.slice(-4)})` : 'Pay with Crypto'}
          </button>

          {txStatus === 'pending' && <p className="text-sm text-gray-500 mt-2">⏳ Waiting for confirmation...</p>}
          {txStatus === 'success' && <p className="text-green-600 mt-2">✅ Payment successful!</p>}
          {txStatus === 'error' && <p className="text-red-500 mt-2">❌ Payment failed. Try again.</p>}
        </div>
      </div>
    </div>
  );
};

export default PaymentOptionPage;
