import { ui } from '../ui';
import { useEffect, useState } from 'react';
import { mix, rnd } from '../utils';
import { hearts } from './Speed';

function drop(score: number) {
  const a = 2 + rnd(8 + Math.floor(score / 5)), b = 2 + rnd(8), op = ['+', '−', '×'][rnd(3)];
  const r = op === '+' ? a + b : op === '−' ? a - b : a * b;
  return { text: `${a} ${op} ${b}`, r, o: mix([r, r + 1 + rnd(3), r - 1 - rnd(3)]) };
}

export default function Rain({ onOver }: { onOver: (score: number) => void }) {
  const [s, setS] = useState(() => ({ score: 0, lives: 3, combo: 0, speed: 0.7, d: drop(0) }));
  const [y, setY] = useState(0);
  const mult = Math.min(5, 1 + Math.floor(s.combo / 3));
  const answer = (ok: boolean) => {
    const score = s.score + (ok ? mult : 0), lives = s.lives - (ok ? 0 : 1);
    if (!lives) return onOver(score);
    setY(0);
    setS({ score, lives, combo: ok ? s.combo + 1 : 0, speed: s.speed + (ok ? 0.05 : 0), d: drop(score) });
  };
  useEffect(() => {
    const t = setInterval(() => setY(v => v + s.speed), 30);
    return () => clearInterval(t);
  }, [s.speed]);
  useEffect(() => { if (y > 190) answer(false); }, [y]);
  return (
    <>
      <h1 className={ui.h1}>Mưa phép tính</h1>
      <p className={ui.text}>{hearts(s.lives)}  Điểm {s.score}, nhân {mult}</p>
      <div className="relative mb-3 h-64 overflow-hidden rounded-3xl border-b-6 border-red-500 bg-card"><div className="absolute inset-x-0 text-center text-4xl font-extrabold" style={{ top: y }}>{s.d.text}</div></div>
      <div className={ui.row}>{s.d.o.map(v => <button className={ui.btn} key={v} onClick={() => answer(v === s.d.r)}>{v}</button>)}</div>
    </>
  );
}
