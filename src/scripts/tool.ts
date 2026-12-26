/* Shared by every calculator: reading inputs, remembering them, reporting results. */
const KEY = 'sfc-me';
type Store = Record<string, string>;

export const load = <T = Store>(key = KEY): T | null => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null; } catch { return null; }
};
export const save = (value: unknown, key = KEY) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: just do not remember */ }
};

const $ = (id: string) => document.getElementById(id) as HTMLInputElement | HTMLSelectElement;

/** Number in a field, or NaN when it is empty or out of range. */
export const num = (id: string) => {
  const el = $(id);
  return el.value === '' || !el.checkValidity() ? NaN : Number(el.value);
};
export const put = (id: string, text: string) => { document.getElementById(id)!.textContent = text; };

/** Text for the WhatsApp button under the tool. Null when there is no valid result. */
export const share = (text: string | null) => document.dispatchEvent(new CustomEvent('tool-result', { detail: text }));

/** Fills in saved height, weight and so on, then redraws on every change. */
export function run(formId: string, draw: () => void) {
  const form = document.getElementById(formId) as HTMLFormElement;
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-keep]')];
  const me = load() ?? {};
  for (const el of fields) {
    const v = me[el.dataset.keep!];
    if (v === undefined) continue;
    const before = el.value;
    el.value = v;
    if (el.value === '' || !el.checkValidity()) el.value = before;
  }
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.keep && el.value !== '' && el.checkValidity()) save({ ...(load() ?? {}), [el.dataset.keep]: el.value });
    draw();
  });
  draw();
}
