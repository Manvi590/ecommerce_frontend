import React, { useState } from 'react';
import API from '../api';

export default function Checkout(){
  const [loading, setLoading] = useState(false);

  const exampleItems = [
    { name: 'Sample Product', amount: 499, quantity: 1 }
  ];

  const handleStripe = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await API.post('/payments/stripe/create-session', { items: exampleItems }, { headers: { Authorization: 'Bearer '+token } });
      // redirect to Stripe hosted checkout
      window.location.href = res.data.url;
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally { setLoading(false); }
  }

  const handleRazorpay = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await API.post('/payments/razorpay/create-order', { amount: 499 }, { headers: { Authorization: 'Bearer '+token } });
      const order = res.data;
      const options = {
        key: process.env.VITE_RAZORPAY_KEY_ID || '', // optionally use key here; better to use from backend
        amount: order.amount,
        currency: order.currency,
        name: 'ShopWave',
        description: 'Test Transaction',
        order_id: order.id,
        handler: function (response){
          alert('Payment successful. Razorpay payment id: ' + response.razorpay_payment_id);
        },
        prefill: { name: 'Customer' },
        theme: { color: '#3399cc' }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally { setLoading(false); }
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Checkout (Demo)</h2>
      <p className="mb-4">This is a demo checkout. Use the buttons below to test Stripe Checkout or Razorpay Checkout (test mode).</p>
      <div className="space-x-3">
        <button onClick={handleStripe} disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded">Pay with Stripe</button>
        <button onClick={handleRazorpay} disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded">Pay with Razorpay</button>
      </div>
    </div>
  )
}
