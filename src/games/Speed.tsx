import { ui } from '../ui';
import { useEffect, useState } from 'react';
import type { SpeedGame } from './questions';

export const hearts = (n: number) => '❤️'.repeat(n) + '🤍'.repeat(3 - n);

export default function Speed({ game, onOver }: { game: SpeedGame; onOver: (score: number) => void }) {
  const [s, setS] = useState(() => ({ turn: 0, score: 0, lives: 3, q: game.make(0), note: '' }));
  const ms = Math.max(game.ms * 0.45, game.ms - s.score * game.ms * 0.025);
  const answer = (ok: boolean) => {
    const score = s.score + Number(ok), lives = s.lives - Number(!ok);
    if (!lives) return onOver(score);
    setS({ turn: s.turn + 1, score, lives, q: game.make(score), note: ok ? 'Đúng!' : `Mất 1 tim. Đáp án: ${s.q.a}` });
  };
  useEffect(() => {
    const t = setTimeout(() => answer(false), ms);
    return () => clearTimeout(t);
  }, [s.turn]);
  return (
    <>
      <h1 className={ui.h1}>{game.name}</h1>
      <p className={ui.text}>{hearts(s.lives)}  Điểm {s.score}</p>
      <div className={ui.bar}><div key={s.turn} className="h-full animate-drain bg-red-500" style={{ animationDuration: `${ms}ms` }} /></div>
      <p className={ui.text}>{s.q.rule}</p>
      <div className={ui.big} style={{ color: s.q.color }}>{s.q.q}</div>
      <div className={ui.row}>{s.q.o.map(v => <button className={ui.btn} key={v} onClick={() => answer(v === s.q.a)}>{v}</button>)}</div>
      <p role="status" className={ui.text}>{s.note}</p>
    </>
  );
}
