import { useEffect, useRef } from 'react';

interface CodeBackdropProps {
  isDark: boolean;
  className?: string;
}

const TOKENS = [
  'git push origin main',
  'git push --force # ¿y si sí?',
  'git stash pop',
  'git blame # fui yo',
  'git commit -m "fix"',
  'git commit -m "fix 2"',
  'git commit -m "fix 3 (final)"',
  'dotnet run',
  'dotnet test',
  'dotnet ef migrations add Init',
  'docker compose up -d',
  'docker ps -a',
  'npm run build',
  'npm run dev',
  'rm -rf node_modules && npm i',
  'npm audit fix --force',
  'SELECT * FROM proyectos',
  'SELECT COUNT(*) FROM bugs',
  'async Task Main()',
  'useEffect(() => {}, [])',
  'app.MapGet("/", ...)',
  'kubectl get pods',
  'terraform plan',
  'tail -f app.log',
  'grep -r "TODO" .',
  'chmod +x deploy.sh',
  'curl -s localhost:5173',
  'ping 8.8.8.8',
  'echo $LUCK',
  'cat README.md',
  'sudo !!',
  'vim # ¿cómo salgo?',
  'while true; do cafe; done',
  'if (bug) { esconder(); }',
  'catch (Exception) { /* shh */ }',
  '// TODO: arreglar después',
  '// funciona en mi máquina',
  'const luck = true;',
];

const SECRET = 'sudo hire lucas';
const SECRET_DONE = '[sudo] ✔ concedido';
const MAIL = 'mailto:lucasberonne@gmail.com?subject=Vi%20tu%20portfolio';

type Line = { x: number; y: number; speed: number; text: string; secret?: boolean; w?: number };

const pick = () => TOKENS[Math.floor(Math.random() * TOKENS.length)];

/** Hero background: faint commands drifting upward, brighter near the cursor. */
export function CodeBackdrop({ isDark, className }: CodeBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const accent = isDark ? '34, 211, 238' : '14, 116, 144';
    const dim = isDark ? '183, 192, 204' : '76, 86, 100';
    const mouse = { x: -9999, y: -9999 };
    const lines: Line[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;

    // The title block covers the centre, so the secret only lives near the edges where it can be clicked.
    const isEdge = (l: Line) => l.x < 260 || l.x > width - 420;
    const seed = () => {
      lines.length = 0;
      const colW = 300;
      for (let c = 0; c < Math.ceil(width / colW) + 1; c++) {
        for (let k = 0; k < 7; k++) {
          lines.push({
            x: c * colW + (k % 2) * 40,
            y: (height / 7) * k + Math.random() * 40,
            speed: 0.12 + Math.random() * 0.18,
            text: pick(),
          });
        }
      }
      const edge = lines.filter(isEdge);
      const hidden = edge[Math.floor(edge.length / 2)] ?? lines[0];
      hidden.text = SECRET;
      hidden.secret = true;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '13px "IBM Plex Mono", ui-monospace, monospace';
      for (const line of lines) {
        if (!reduce) line.y -= line.speed;
        if (line.y < -20) {
          line.y = height + 20;
          line.secret = isEdge(line) && Math.random() < 0.12;
          line.text = line.secret ? SECRET : pick();
        }
        const d = Math.hypot(line.x + 60 - mouse.x, line.y - mouse.y);
        const near = d < 200 ? 1 - d / 200 : 0;
        // Fade in/out near the top and bottom so lines never pop in or out.
        const edge = Math.max(0, Math.min(1, Math.min(line.y, height - line.y) / 90));
        ctx.fillStyle = `rgba(${near > 0 ? accent : dim}, ${(0.16 + near * 0.7) * edge})`;
        ctx.fillText(line.text, line.x, line.y);
        if (line.secret) line.w = ctx.measureText(line.text).width;
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const secretAt = (x: number, y: number) =>
      lines.find(
        (l) => l.secret && l.w && x >= l.x - 4 && x <= l.x + l.w + 4 && y >= l.y - 14 && y <= l.y + 6,
      );
    const onHover = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      canvas.style.cursor = secretAt(e.clientX - rect.left, e.clientY - rect.top) ? 'pointer' : '';
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const hit = secretAt(e.clientX - rect.left, e.clientY - rect.top);
      if (!hit) return;
      hit.text = SECRET_DONE;
      hit.secret = false;
      hit.speed = 0;
      window.setTimeout(() => {
        window.location.href = MAIL;
      }, 900);
    };

    console.log(
      '%c¿Mirando el código? %cBuscá la línea que dice `sudo hire lucas` en el fondo.',
      'color:#22d3ee;font-weight:bold',
      'color:inherit',
    );

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointermove', onHover, { passive: true });
    canvas.addEventListener('click', onClick);
    document.addEventListener('pointerleave', onLeave);
    // Pausa la animación cuando el hero no se ve (scroll) para no gastar CPU/batería.
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    observer.observe(canvas);

    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointermove', onHover);
      canvas.removeEventListener('click', onClick);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [isDark]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
