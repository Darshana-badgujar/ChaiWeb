import { useState } from 'react';
import { MENU, PRICE } from '../data/menu';
import ChaiScene from './ChaiScene';
import Viewer from './Viewer';
import Stall from './Stall';
import OrderForm from './OrderForm';

const go = id => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

export default function Shop() {
  const [cat, setCat] = useState('Kulhad chai');
  const [find, setFind] = useState('');
  const [cart, setCart] = useState({});
  const [view, setView] = useState(null);
  const [hover, setHover] = useState(null);

  const add = (n, d) => setCart(old => {
    const next = { ...old, [n]: Math.min(20, (old[n] || 0) + d) };
    if (next[n] < 1) delete next[n];
    return next;
  });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const list = Object.keys(find ? PRICE : MENU[cat]).filter(n => n.toLowerCase().includes(find.toLowerCase()));

  return (
    <>
      {view && <Viewer key={view} name={view} onAdd={() => add(view, 1)} onClose={() => setView(null)} />}
      <nav>
        Chai Tapari BZ
        <span>
          <button onClick={() => go('menu')}>Menu</button>{' '}
          <button onClick={() => go('order')}>Cart {count}</button>
        </span>
      </nav>
      <Stall />
      <div id="menu">
        <h2>Hamari chai</h2>
        <input placeholder="Chai dhoondiye" value={find} onChange={e => setFind(e.target.value)} />
        <div className="tabs">
          {Object.keys(MENU).map(c => (
            <button key={c} aria-pressed={c === cat} onClick={() => { setCat(c); setFind(''); }}>{c}</button>
          ))}
        </div>
        {list.map(n => (
          <div className="row" key={n} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)}>
            <span>
              <button className="see" onClick={() => setView(n)}>{n}</button>
              {hover === n && !view && <div className="peek"><ChaiScene name={n} speed={0.7} /></div>}
            </span>
            ₹{PRICE[n]}
            <button onClick={() => add(n, 1)}>Add</button>
          </div>
        ))}
      </div>
      <OrderForm cart={cart} add={add} clear={() => setCart({})} />
    </>
  );
}
