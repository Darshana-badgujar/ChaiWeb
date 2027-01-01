import { useEffect, useState } from 'react';
import ChaiScene from './ChaiScene';

export default function Viewer({ name, onAdd, onClose }) {
  const [run, setRun] = useState(0);
  const [added, setAdded] = useState(0);
  useEffect(() => {
    const esc = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="view" role="dialog" aria-label={name}>
      <h2>{name}</h2>
      <ChaiScene key={run} name={name} />
      <div>
        <button onClick={() => { onAdd(); setAdded(added + 1); }}>{added ? `Cart mein ${added}` : ' Add a Cart'}</button>
        <button onClick={() => setRun(run + 1)}>Make Again</button>
        <button onClick={onClose}>Back to Main</button>
      </div>
    </div>
  );
}
