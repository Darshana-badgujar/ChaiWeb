
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function placeOrder(order) {
  const res = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });

  if (!res.ok) throw new Error('Order failed');

  return res.json();
}
