export function fmt(n: number, decimals = 2): string {
  return n.toLocaleString('es-CR', { minimumFractionDigits: 0, maximumFractionDigits: decimals });
}

export function bindSlider(
  root: HTMLElement,
  id: string,
  onChange: (value: number) => void
): HTMLInputElement | null {
  const el = root.querySelector<HTMLInputElement>(`#${id}`);
  if (!el) return null;
  el.addEventListener('input', () => onChange(parseFloat(el.value)));
  return el;
}

export function setText(root: HTMLElement | Document, selector: string, text: string) {
  root.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.textContent = text));
}

export function loop(callback: (dt: number, t: number) => void): () => void {
  let raf = 0;
  let last = performance.now();
  let elapsed = 0;
  let running = true;
  function frame(now: number) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    callback(dt, elapsed);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => { running = false; cancelAnimationFrame(raf); };
}
