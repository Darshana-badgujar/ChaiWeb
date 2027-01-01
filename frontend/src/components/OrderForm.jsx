import { useState } from 'react';
import { PRICE } from '../data/menu';
import { placeOrder } from '../api/orders';
import Bill from './Bill';

export default function OrderForm({ cart, add, clear }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [bill, setBill] = useState(null);
  const names = Object.keys(cart);
  const total = names.reduce((sum, n) => sum + cart[n] * PRICE[n], 0);

  const submit = async () => {
    if (!names.length || !name.trim() || !/^\d{10}$/.test(phone)) {
      return setMsg('Cart mein chai, naam aur 10 digit phone number daaliye.');
    }
    setBusy(true);
    try {
      const order = await placeOrder({ name, phone, items: cart });
      setBill({ id: order.id, total: order.total, name, phone, items: cart, date: new Date().toLocaleString('en-IN') });
      clear();
      setMsg(`Order #${order.id} mil gaya. Total ₹${order.total}`);
    } catch {
      setMsg('Order nahi gaya. Dobara try kijiye.');
    }
    setBusy(false);
  };

  return (
    <div id="order">
      <h2>Aapka order</h2>
      {names.map(n => (
        <div className="row" key={n}>
          <span>{n}</span>
          <button onClick={() => add(n, -1)}>−</button>
          {cart[n]}
          <button onClick={() => add(n, 1)}>+</button>
        </div>
      ))}
      <p>Total ₹{total}</p>
      <input placeholder="Naam" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
      <button onClick={submit} disabled={busy}> Place Order</button>
      <p role="status">{msg}</p>
      {bill && <Bill bill={bill} />}
    </div>
  );
}
