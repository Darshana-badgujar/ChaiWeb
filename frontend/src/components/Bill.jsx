
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { PRICE } from '../data/menu';

const UPI_ID = ''; // khaali = demo QR. Asli payment ke liye apni merchant UPI ID
const SHOP = 'Chai Tapari BZ';

export default function Bill({ bill }) {
  const [qr, setQr] = useState('');
  const link = UPI_ID &&
    `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(SHOP)}&am=${bill.total}&cu=INR&tn=${encodeURIComponent('Order ' + bill.id)}`;

  useEffect(() => {
    const text = link || `DEMO BILL Rs ${bill.total} - yeh payment QR nahi hai`;
    QRCode.toDataURL(text, { width: 220 }).then(setQr);
  }, [link, bill.total]);

  return (
    <div className="bill">
      <h2>{SHOP}</h2>
      <p>Bill #{bill.id}<br />{bill.date}<br />{bill.name}, {bill.phone}</p>
      <table>
        <thead><tr><th>Chai</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          {Object.entries(bill.items).map(([n, q]) => (
            <tr key={n}><td>{n}</td><td>{q}</td><td>₹{PRICE[n]}</td><td>₹{PRICE[n] * q}</td></tr>
          ))}
        </tbody>
      </table>
      <h3>Total ₹{bill.total}</h3>
      {qr && (
        <>
          <img src={qr} alt={link ? 'UPI payment QR' : 'Demo QR'} />
          {link
            ? <p>UPI app se scan kijiye. <a href={link}>Phone par yahan tap kijiye</a></p>
            : <p><strong>DEMO QR: This is demo qr .</strong></p>}
        </>
      )}
      <button className="noprint" onClick={() => window.print()}>Print / PDF save</button>
    </div>
  );
}