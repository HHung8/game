import { ui } from '../ui';
import { useEffect, useState } from 'react';
import { mix } from '../utils';
import { SKILLS, skillDeck } from './questions';

interface Props { skill: number; level: number; onDone: (right: number, total: number) => void }

function Memory({ level, onAnswer }: { level: number; onAnswer: (ok: boolean) => void }) {
  const n = Math.min(2 + level, 10);
  const [target] = useState(() => new Set(mix([...Array(16).keys()]).slice(0, n)));
  const [picked, setPicked] = useState<number[]>([]);
  const [phase, setPhase] = useState<'show' | 'play' | 'end'>('show');
  useEffect(() => {
    const t = setTimeout(() => setPhase('play'), 900 + n * 150);
    return () => clearTimeout(t);
  }, [n]);
  const tap = (i: number) => {
    if (phase !== 'play' || picked.includes(i)) return;
    const ok = target.has(i);
    if (ok) setPicked([...picked, i]);
    if (!ok || picked.length + 1 === n) { setPhase('end'); onAnswer(ok); }
  };
  return (
    <div className="grid grid-cols-4 gap-2">
      {[...Array(16).keys()].map(i => (
        <button key={i} aria-label={`Ô ${i + 1}`} onClick={() => tap(i)}
          className={`aspect-square cursor-pointer rounded-2xl ${picked.includes(i) || (phase !== 'play' && target.has(i)) ? 'bg-amber-400' : 'bg-card'}`} />
      ))}
    </div>
  );
}

export default function Skill({ skill, level, onDone }: Props) {
  const [deck] = useState(() => (skill === 1 ? [] : skillDeck(skill, level)));
  const total = skill === 1 ? 5 : deck.length;
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [read, setRead] = useState(false);
  const q = deck[i];
  const answer = (ok: boolean) => { setResult(ok); if (ok) setRight(r => r + 1); };
  const next = () => {
    if (i + 1 === total) return onDone(right, total);
    setI(i + 1); setResult(null); setRead(false);
  };
  return (
    <>
      <h1 className={ui.h1}>{SKILLS[skill].name}</h1>
      <p className={ui.text}>Câu {i + 1}/{total}, cấp {level}</p>
      {skill === 1 ? <Memory key={i} level={level} onAnswer={answer} />
        : q.passage && !read ? <><p className={ui.text}>{q.passage}</p><button className={ui.main} onClick={() => setRead(true)}>Đã đọc xong</button></>
        : <>
          <div className={ui.big}>{q.q}</div>
          {q.o.map(v => <button className={ui.btn} key={v} disabled={result !== null} onClick={() => answer(v === q.a)}>{v}</button>)}
        </>}
      {result !== null && <>
        <p role="status" className={ui.text}>{result ? 'Đúng!' : `Chưa đúng. ${q ? 'Đáp án: ' + q.a : ''}`}</p>
        <button className={ui.main} onClick={next}>Tiếp</button>
      </>}
    </>
  );
}
