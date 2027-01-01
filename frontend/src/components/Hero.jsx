import { useEffect, useRef } from 'react';
import { startScene } from '../scene/heroScene';

const STEPS = [
  ['Adrak aur elaichi', 'Taaza adrak aur hari elaichi sabse pehle.'],
  ['Garam masale', 'Dalchini, laung aur kali mirch ki garmahat.'],
  ['Kadak patti', 'Patti ubalti hai jab tak rang gehra na ho.'],
  ['Phir doodh', 'Doodh padte hi rang badalta hai.'],
];

export default function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const stop = startScene(el);
    return () => { stop(); el.textContent = ''; };
  }, []);
  return (
    <>
      <div id="stage" ref={ref} />
      <main>
        <section><div><h1>Chai Tapari BZ</h1><p>Scroll to make your chai..</p></div></section>
        {STEPS.map(([title, text]) => (
          <section key={title}><div><h2>{title}</h2><p>{text}</p></div></section>
        ))}
        <section>
          <div>
            <h2>Chai taiyaar</h2>
            <button onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}> See Menu </button>
          </div>
        </section>
      </main>
    </>
  );
}
