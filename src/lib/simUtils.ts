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

/**
 * Backs a canvas with a pixel buffer matched to its actual displayed CSS size
 * × devicePixelRatio, so drawing stays crisp instead of being upscaled/blurred.
 * Draw code keeps using the logical coordinate system (logicalW × logicalH).
 */
export function setupHiDPICanvas(
  canvas: HTMLCanvasElement,
  logicalW: number,
  logicalH: number
): CanvasRenderingContext2D | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const cssWidth = canvas.clientWidth || logicalW;
    const cssHeight = cssWidth * (logicalH / logicalW);
    canvas.style.height = `${cssHeight}px`;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    ctx!.setTransform(canvas.width / logicalW, 0, 0, canvas.height / logicalH, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);
  return ctx;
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
