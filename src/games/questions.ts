import { ENGLISH, READING, SPELLING, VOCAB } from '../data';
import { mix, rnd } from '../utils';

export interface Question { rule?: string; passage?: string; q: string; o: string[]; a: string; color?: string }

export const SKILLS = [
  { name: 'Tính toán', color: '#f07c12' },
  { name: 'Trí nhớ', color: '#8b5cf6' },
  { name: 'Chính tả', color: '#1f9d55' },
  { name: 'Đọc hiểu', color: '#2f7de1' },
  { name: 'Tiếng Anh', color: '#e5484d' },
];

function math(lv: number): Question {
  const a = 5 + rnd(10 * lv), b = 2 + rnd(4 + lv), op = ['+', '−', '×'][rnd(lv < 3 ? 2 : 3)];
  const r = op === '+' ? a + b : op === '−' ? a - b : a * b;
  const set = new Set([r]);
  while (set.size < 4) set.add(r + rnd(13) - 6);
  return { q: `${a} ${op} ${b}`, o: mix([...set].map(String)), a: String(r) };
}

export function skillDeck(skill: number, lv: number): Question[] {
  if (skill === 0) return Array.from({ length: 8 }, () => math(lv));
  if (skill === 2) return mix(SPELLING).slice(0, 8).map(([a, b]) => ({ q: 'Cách viết nào đúng?', o: mix([a, b]), a }));
  if (skill === 3) return mix(READING).slice(0, 4).map(([passage, q, a, ...w]) => ({ passage, q, a, o: mix([a, ...w]) }));
  return mix(ENGLISH).slice(0, 8).map(([q, a, ...w]) => ({ q, a, o: mix([a, ...w]) }));
}

const COLORS = [['Đỏ', '#e5484d'], ['Xanh lá', '#1f9d55'], ['Xanh dương', '#2f7de1'], ['Cam', '#f07c12']];

export interface SpeedGame { id: string; name: string; icon: string; color: string; ms: number; make: (score: number) => Question }

// Thêm trò tốc độ mới: chỉ cần thêm một mục vào mảng này.
export const SPEED_GAMES: SpeedGame[] = [
  { id: 'flip', name: 'Đổi luật', icon: '🔀', color: '#8b3fd1', ms: 4000, make: score => {
    const n = [1, 2, 3, 4, 6, 7, 8, 9][rnd(8)], big = Math.floor(score / 4) % 2 === 1;
    const o = big ? ['Nhỏ hơn 5', 'Lớn hơn 5'] : ['Chẵn', 'Lẻ'];
    return { rule: big ? 'Luật: so với 5' : 'Luật: chẵn hay lẻ?', q: String(n), o, a: o[big ? Number(n > 5) : n % 2] };
  } },
  { id: 'truth', name: 'Đúng hay sai', icon: '⚖️', color: '#13875a', ms: 5000, make: () => {
    const a = 3 + rnd(15), b = 2 + rnd(9), ok = rnd(2) === 1, r = a + b + (ok ? 0 : [-2, -1, 1, 2][rnd(4)]);
    return { q: `${a} + ${b} = ${r}`, o: ['Đúng', 'Sai'], a: ok ? 'Đúng' : 'Sai' };
  } },
  { id: 'color', name: 'Màu đánh lừa', icon: '🎨', color: '#d6336c', ms: 4000, make: () => {
    const w = rnd(4), c = rnd(4);
    return { rule: 'Chữ này màu gì?', q: COLORS[w][0], color: COLORS[c][1], o: COLORS.map(x => x[0]), a: COLORS[c][0] };
  } },
  { id: 'words', name: 'Từ vựng chớp nhoáng', icon: '⚡', color: '#c2560c', ms: 5000, make: () => {
    const [a, b, c] = mix(VOCAB);
    return { q: a[0], o: mix([a[1], b[1], c[1]]), a: a[1] };
  } },
];
