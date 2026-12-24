export interface Save { sk: number[]; lv: number[]; streak: number; day: string; best: Record<string, number> }

const empty: Save = { sk: [0, 0, 0, 0, 0], lv: [1, 1, 1, 1, 1], streak: 0, day: '', best: {} };

export function load(): Save {
  try { return { ...empty, ...JSON.parse(localStorage.getItem('ln-save') ?? '{}') }; } catch { return empty; }
}
export function persist(save: Save) {
  try { localStorage.setItem('ln-save', JSON.stringify(save)); } catch { /* trình duyệt chặn lưu */ }
}
