import { useEffect, useRef } from 'react';
import { tapari } from '../scene/tapariScene';

export default function Stall() {
  const scene = useRef(null);
  const bubble = useRef(null);
  useEffect(() => {
    const el = scene.current;
    const stop = tapari(el, bubble.current);
    return () => { stop(); el.querySelector('canvas')?.remove(); };
  }, []);
  return (
    <div id="stall">
      <h2>Hamari tapari</h2>
      <div className="scene" ref={scene}>
        <div className="say" ref={bubble} style={{ opacity: 0 }} />
      </div>
    </div>
  );
}
