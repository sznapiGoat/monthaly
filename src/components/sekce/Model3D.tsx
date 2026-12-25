"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { localize, pick, type Lang } from "@/lib/i18n";
import { Sheet } from "./Sheet";

// 3D model ocelové konstrukce kreslený do canvasu (bez knihoven): rámy po 5 m, čelní sloupy, vaznice, ztužidla.
// Rozměry z posuvníků jdou do poptávky. Orientační model, ne statický návrh.
type Dims = { w: number; l: number; h: number };
type V3 = [number, number, number];

const PITCH = Math.tan((14 * Math.PI) / 180); // sklon střechy
const DIST = 74; // nejmenší vzdálenost kamery; větší hala kameru odsune, ale méně než úměrně, takže pořád roste
const TILT = -0.42; // pohled shora

function segments({ w, l, h }: Dims) {
  const hr = h + (w / 2) * PITCH;
  const x = w / 2;
  const z0 = -l / 2;
  const bays = Math.round(l / 5);
  const frame: [V3, V3][] = [];
  const longi: [V3, V3][] = [];
  const brace: [V3, V3][] = [];
  for (let i = 0; i <= bays; i++) {
    const z = z0 + i * 5;
    frame.push(
      [
        [-x, 0, z],
        [-x, h, z],
      ],
      [
        [x, 0, z],
        [x, h, z],
      ],
      [
        [-x, h, z],
        [0, hr, z],
      ],
      [
        [x, h, z],
        [0, hr, z],
      ],
    );
  }
  const zl = z0 + bays * 5;
  // Čelní sloupy v obou štítech, rozteč nejvýš 5 m rovnoměrně přes šířku (u 20 m po 5 m), až pod střešní vazník.
  const gaps = Math.ceil(w / 5);
  for (let k = 1; k < gaps; k++) {
    const xi = -x + (k * w) / gaps;
    const top = h + (x - Math.abs(xi)) * PITCH;
    for (const z of [z0, zl]) {
      frame.push([
        [xi, 0, z],
        [xi, top, z],
      ]);
    }
  }
  for (const [a, b] of [
    [
      [-x, h],
      [-x, h],
    ],
    [
      [x, h],
      [x, h],
    ],
    [
      [0, hr],
      [0, hr],
    ],
    [
      [-x / 2, (h + hr) / 2],
      [-x / 2, (h + hr) / 2],
    ],
    [
      [x / 2, (h + hr) / 2],
      [x / 2, (h + hr) / 2],
    ],
    [
      [-x, h / 2],
      [-x, h / 2],
    ],
    [
      [x, h / 2],
      [x, h / 2],
    ],
  ] as [number, number][][])
    longi.push([
      [a[0], a[1], z0],
      [b[0], b[1], zl],
    ]);
  // Ztužidla v krajních polích stěn a střechy.
  for (const zs of [z0, zl - 5]) {
    for (const s of [-1, 1]) {
      brace.push(
        [
          [s * x, 0, zs],
          [s * x, h, zs + 5],
        ],
        [
          [s * x, h, zs],
          [s * x, 0, zs + 5],
        ],
      );
      brace.push(
        [
          [s * x, h, zs],
          [0, hr, zs + 5],
        ],
        [
          [0, hr, zs],
          [s * x, h, zs + 5],
        ],
      );
    }
  }
  return { frame, longi, brace, hr, bays };
}

export function Model3D({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [dims, setDims] = useState<Dims>({ w: 20, l: 30, h: 6 });
  const canvas = useRef<HTMLCanvasElement>(null);
  const dimsRef = useRef(dims);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    dimsRef.current = dims;
    redraw.current();
  }, [dims]);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0,
      H = 0,
      yaw = -0.7,
      raf = 0,
      visible = true,
      last = 0;
    let drag: { x: number; yaw: number } | null = null;
    let idleUntil = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.offsetWidth;
      H = cv.offsetHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const dm = dimsRef.current;
      const { frame, longi, brace, hr } = segments(dm);
      const cy = Math.cos(yaw),
        sy = Math.sin(yaw),
        ct = Math.cos(TILT),
        st = Math.sin(TILT);
      const focal = Math.min(W, H * 1.3) * 1.75;
      const midY = hr / 2;
      const dist = Math.max(DIST, 2.1 * Math.hypot(dm.w, dm.l, hr));
      const proj = ([x, y, z]: V3) => {
        const rx = x * cy - z * sy;
        const rz = x * sy + z * cy;
        const yy = y - midY;
        const ry = yy * ct - rz * st;
        const rz2 = yy * st + rz * ct + dist;
        return [W / 2 + (rx / rz2) * focal, H * 0.6 - (ry / rz2) * focal, rz2] as const;
      };
      ctx.clearRect(0, 0, W, H);

      // Podlaha: mřížka po 5 m kolem největší možné haly.
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(143,214,255,0.10)";
      ctx.beginPath();
      for (let g = -35; g <= 35; g += 5) {
        let a = proj([g, 0, -35]),
          b = proj([g, 0, 35]);
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        a = proj([-35, 0, g]);
        b = proj([35, 0, g]);
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
      }
      ctx.stroke();

      const line = (segs: [V3, V3][], color: string, width: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        for (const [a, b] of segs) {
          const p = proj(a),
            q = proj(b);
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
        }
        ctx.stroke();
      };
      line(brace, "rgba(255,255,255,0.22)", 1);
      line(longi, "rgba(255,255,255,0.55)", 1.2);
      line(frame, "#1bafff", 1.8);

      // Kóty a člověk pro měřítko (1,8 m) u předního rohu.
      const x = dm.w / 2,
        z0 = -dm.l / 2,
        zl = z0 + Math.round(dm.l / 5) * 5;
      ctx.font = "600 12px ui-monospace, monospace";
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.textAlign = "center";
      const label = (a: V3, b: V3, text: string, dy = 0) => {
        const p = proj(a),
          q = proj(b);
        ctx.fillText(text, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + dy);
      };
      label([-x, 0, z0], [x, 0, z0], `${dm.w} m`, 18);
      label([x, 0, z0], [x, 0, zl], `${dm.l} m`, 18);
      label([-x, 0, z0], [-x, dm.h, z0], `${dm.h} m`);
      const m0 = proj([x + 2, 0, z0 - 2]),
        m1 = proj([x + 2, 1.8, z0 - 2]);
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(m0[0], m0[1]);
      ctx.lineTo(m1[0], m1[1]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(m1[0], m1[1] - 2, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();
    };
    redraw.current = draw;

    // Smyčka běží, jen když je model na obrazovce; mimo ni se zastaví úplně a po návratu naváže.
    const loop = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!drag && !reduced && now > idleUntil) {
        yaw += dt * 0.18;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf) return;
      raf = requestAnimationFrame((n) => {
        last = n;
        loop(n);
      });
    };

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, yaw };
      cv.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      yaw = drag.yaw + (e.clientX - drag.x) * 0.008;
      draw();
    };
    const up = () => {
      drag = null;
      idleUntil = performance.now() + 2500;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(cv);
    const onResize = () => {
      size();
      draw();
    };
    window.addEventListener("resize", onResize);
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    size();
    draw();
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
    };
  }, []);

  const lRounded = Math.round(dims.l / 5) * 5;
  const href = localize(lang, `/poptavka?sirka=${dims.w}&delka=${lRounded}&vyska=${String(dims.h).replace(".", ",")}`);
  const slider = (key: keyof Dims, label: string, min: number, max: number, step: number) => (
    <label className="grid grid-cols-[64px_1fr_52px] items-center gap-3">
      <span className="text-white/60">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={dims[key]}
        onChange={(e) => setDims((d) => ({ ...d, [key]: Number(e.target.value) }))}
        className="h-6 w-full cursor-pointer accent-azure pointer-coarse:h-11"
      />
      <span className="text-right font-mono tabular-nums text-white">{String(dims[key]).replace(".", ",")} m</span>
    </label>
  );

  return (
    <Sheet
      stamp={
        <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-end">
          {/* Na dotyku mají posuvníky výšku 44 px, ať se dobře chytají prstem. */}
          <div className="grid gap-1.5 text-[13px] pointer-coarse:gap-0">
            {slider("w", t("Šířka", "Šírka"), 10, 40, 1)}
            {slider("l", t("Délka", "Dĺžka"), 15, 60, 5)}
            {slider("h", t("Boční výška", "Bočná výška"), 4, 10, 0.5)}
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="text-[13px] text-white/60">
              {t("Plocha", "Plocha")}{" "}
              <span className="font-mono text-[18px] font-semibold tabular-nums text-white">{(dims.w * lRounded).toLocaleString("cs-CZ")} m²</span>
            </div>
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-md bg-royal px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-royal-dark"
            >
              {t("Poptat tuto halu", "Dopytovať túto halu")} →
            </Link>
          </div>
          <p className="text-[12px] text-white/65 sm:col-span-2">
            {t(
              "Orientační model. Konstrukci navrhne projektant podle zatížení v místě stavby. Model otočíte tažením.",
              "Orientačný model. Konštrukciu navrhne projektant podľa zaťaženia v mieste stavby. Model otočíte ťahaním.",
            )}
          </p>
        </div>
      }
    >
      <canvas
        ref={canvas}
        className="block aspect-[16/10] w-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label={t(`3D model haly ${dims.w} × ${lRounded} × ${dims.h} m`, `3D model haly ${dims.w} × ${lRounded} × ${dims.h} m`)}
        role="img"
      />
    </Sheet>
  );
}
