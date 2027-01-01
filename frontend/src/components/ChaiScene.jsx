import { useEffect, useRef, useState } from 'react';
import { brew } from '../scene/brewScene';
import { ING, RECIPE } from '../data/menu';

export default function ChaiScene({ name, speed }) {
  const ref = useRef(null);
  const [now, setNow] = useState('');
  useEffect(() => brew(ref.current, name, setNow, speed), [name, speed]);
  return (
    <>
      <div className="gl" ref={ref} />
      <b>{now}</b>
      <p>{RECIPE[name].split('').map(k => ING[k][0]).join(', ')}</p>
    </>
  );
}
