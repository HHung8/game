import { ui } from './ui';
import { useState, type CSSProperties } from 'react';
import Rain from './games/Rain';
import Skill from './games/Skill';
import Speed from './games/Speed';
import { SKILLS, SPEED_GAMES } from './games/questions';
import { load, persist, type Save } from './storage';
import { day } from './utils';

type Screen =
  | { name: 'home' }
  | { name: 'skill'; queue: number[]; daily: boolean }
  | { name: 'speed'; id: string }
  | { name: 'result'; title: string; score: string; label: string; next: Screen };

const color = (c: string) => ({ '--c': c }) as CSSProperties;
const RAIN = { id: 'rain', name: 'Mưa phép tính', icon: '🌧️', color: '#2f6fe0' };

export default function App() {
  const [save, setSave] = useState(load);
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const update = (s: Save) => { setSave(s); persist(s); };

  const finishSkill = (queue: number[], daily: boolean, right: number, total: number) => {
    const [g, ...rest] = queue, pct = Math.round(right / total * 100);
    const sk = [...save.sk], lv = [...save.lv];
    sk[g] = sk[g] ? Math.round((sk[g] + pct) / 2) : pct;
    lv[g] = pct >= 75 ? Math.min(8, lv[g] + 1) : pct < 50 ? Math.max(1, lv[g] - 1) : lv[g];
    let { streak, day: last } = save;
    if (daily && !rest.length && last !== day()) { streak = last === day(1) ? streak + 1 : 1; last = day(); }
    update({ ...save, sk, lv, streak, day: last });
    setScreen({ name: 'result', title: SKILLS[g].name, score: `${right}/${total}`,
      label: rest.length ? 'Trò tiếp theo' : 'Về trang chính',
      next: rest.length ? { name: 'skill', queue: rest, daily } : { name: 'home' } });
  };

  const over = (id: string, score: number) => {
    const record = score > (save.best[id] ?? 0);
    if (record) update({ ...save, best: { ...save.best, [id]: score } });
    setScreen({ name: 'result', title: record ? 'Kỷ lục mới!' : 'Hết lượt', score: `${score} điểm`,
      label: 'Chơi lại', next: { name: 'speed', id } });
  };

  const back = <button className={ui.btn} onClick={() => setScreen({ name: 'home' })}>Về trang chính</button>;

  if (screen.name === 'skill') {
    const g = screen.queue[0];
    return <>
      <Skill key={g} skill={g} level={save.lv[g]} onDone={(r, t) => finishSkill(screen.queue, screen.daily, r, t)} />
      {back}
    </>;
  }
  if (screen.name === 'speed') {
    const game = SPEED_GAMES.find(x => x.id === screen.id);
    return <>
      {game ? <Speed game={game} onOver={s => over(game.id, s)} /> : <Rain onOver={s => over('rain', s)} />}
      {back}
    </>;
  }
  if (screen.name === 'result') return <>
    <h1 className={ui.h1}>{screen.title}</h1>
    <div className={ui.big}>{screen.score}</div>
    <button className={ui.main} onClick={() => setScreen(screen.next)}>{screen.label}</button>
    {screen.next.name !== 'home' && back}
  </>;

  const streak = save.day === day() || save.day === day(1) ? save.streak : 0;
  return <>
    <div className="rounded-3xl bg-linear-135 from-indigo-600 to-fuchsia-600 p-6 text-center text-white">
      <b className="block text-5xl font-extrabold">🔥 {streak}</b>
      <div>ngày liên tiếp{save.day === day() && '. Hôm nay đã xong!'}</div>
      <button className="mt-3.5 w-full cursor-pointer rounded-2xl border-b-4 border-amber-600 bg-amber-300 py-3.5 font-semibold text-amber-950" onClick={() => setScreen({ name: 'skill', queue: [0, 1, 2, 3, 4], daily: true })}>Bài tập hôm nay (5 trò)</button>
    </div>
    <h2 className={ui.h2}>Trò tốc độ</h2>
    <div className="grid grid-cols-2 gap-2.5">
      {[RAIN, ...SPEED_GAMES].map(g => (
        <button className="min-h-32 cursor-pointer rounded-2xl border-b-4 border-black/25 bg-(--c) p-4 text-left font-semibold leading-snug text-white first:col-span-2" key={g.id} style={color(g.color)} onClick={() => setScreen({ name: 'speed', id: g.id })}>
          <span className="mb-2 block text-3xl">{g.icon}</span>{g.name}<small className="mt-1 block font-normal">Kỷ lục {save.best[g.id] ?? 0}</small>
        </button>
      ))}
    </div>
    <h2 className={ui.h2}>Rèn kỹ năng</h2>
    {SKILLS.map((s, i) => (
      <button key={s.name} className={`${ui.btn} flex flex-wrap items-center justify-between text-left`} style={color(s.color)} onClick={() => setScreen({ name: 'skill', queue: [i], daily: false })}>
        <div>{s.name}</div><small className="opacity-70">Cấp {save.lv[i]}, {save.sk[i]}%</small>
        <div className={`${ui.bar} mt-2`}><i className="block h-full rounded-full bg-(--c)" style={{ width: `${save.sk[i]}%` }} /></div>
      </button>
    ))}
  </>;
}
