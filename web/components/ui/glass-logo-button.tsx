"use client";

import { forwardRef, useEffect, useId, useRef } from "react";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

/* ──────────────────────────────────────────────────────────────
   Glass logo button — adapted for Liwa Concept.

   What changed from the stock component, and why:
   · The logo is Liwa's own mark (two panels with a slit of light),
     not the stock "^^ brackets" of a different brand.
   · No colour literal survives: every stop reads a --glb-* token
     declared in globals.css, so the button follows the theme and
     the dark mode without a second code path.
   · PAD is 0 and the svg paints outside its box, so a 54px button
     stays a 54px hit target while the glow still spills.
   · The blur scales with the mark, otherwise a 26px logo gooes
     into mush at the stock 5.5px.
   · It forwards a ref and spreads button props, because it has to
     carry aria-expanded / aria-controls for the Saud panel.
   ────────────────────────────────────────────────────────────── */

// #region formation
export const FORMATION_SECONDS = 1.25;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const inOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const outBack = (k: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
};

export type Frame = {
  w: number;
  h: number;
  r: number;
  sx: number;
  sy: number;
  seed: number;
  drops: number;
  bars: number;
  settle: number;
  chroma: number;
  done: boolean;
};

/** The button at `t` seconds into its formation: a bubble grows and squares off,
 * a seed of light splits into four droplets, the droplets run together into two
 * bars, and the bars thicken and close into Liwa's two panels. */
export function formation(t: number, W: number, H: number, R: number): Frame {
  const m = Math.min(W, H);
  const grow = outBack(seg(t, 0, 0.3));
  const d = lerp(0.32, 1, grow) * m;
  const morph = inOutCubic(seg(t, 0.24, 0.48));
  const w = lerp(d, W, morph);
  const h = lerp(d, H, morph);
  const r = Math.min(lerp(d / 2, R, morph), w / 2, h / 2);
  // a jelly wobble once the bubble has reached its size
  const since = t - 0.46;
  const wob = since > 0 ? Math.sin(since * 19) * Math.exp(-since * 5) * 0.045 : 0;
  const chroma = seg(t, 0, 0.08) * (1 - inOutCubic(seg(t, 0.68, FORMATION_SECONDS)));
  return {
    w,
    h,
    r,
    sx: 1 + wob,
    sy: 1 - wob,
    seed: outBack(seg(t, 0, 0.16)),
    drops: outBack(seg(t, 0.3, 0.44)),
    bars: inOutCubic(seg(t, 0.4, 0.58)),
    settle: inOutCubic(seg(t, 0.62, 0.86)),
    chroma,
    done: t >= FORMATION_SECONDS,
  };
}

/** A rounded rectangle centred on 0,0 as path data. */
export function roundRect(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  return (
    "M" + (x + r) + " " + y + "H" + (x + w - r) + "A" + r + " " + r + " 0 0 1 " + (x + w) + " " + (y + r) +
    "V" + (y + h - r) + "A" + r + " " + r + " 0 0 1 " + (x + w - r) + " " + (y + h) +
    "H" + (x + r) + "A" + r + " " + r + " 0 0 1 " + x + " " + (y + h - r) +
    "V" + (y + r) + "A" + r + " " + r + " 0 0 1 " + (x + r) + " " + y + "Z"
  );
}

/** One side of the mark, in logo units (the mark is 100 units tall).
 * side = -1 the start panel, 1 the end panel. Direction-neutral: the mark is
 * symmetric, so it is never mirrored between RTL and LTR. */
export function sidePiece(f: Frame, side: number) {
  const stroke = lerp(20, 34, f.settle);     // a bar thickens into a panel
  const half = 50 - stroke / 2;              // round caps keep the panel 100 tall
  const bx = lerp(46, 25, f.settle) * side;  // and slide in, closing the slit
  const dx = lerp(58, 46, f.bars) * side;    // droplets bead wide, then line up
  const dy = lerp(52, half, f.bars);
  const dropR = f.drops * lerp(lerp(13, 20, f.bars), 0, f.settle);
  let path = "";
  if (f.bars > 0.02) {
    const reach = lerp(half, 0, f.bars);     // the bar closes from both ends inward
    path = "M" + bx + " " + -half + "L" + bx + " " + -reach +
           "M" + bx + " " + half + "L" + bx + " " + reach;
  }
  return { path, top: [dx, -dy], bottom: [dx, dy], dropR, stroke };
}
// #endregion

export type GlassLogoButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  /** Button width in px. */
  width?: number;
  /** Button height in px. Lower it for a pill. */
  height?: number;
  /** Height of the mark in px. Defaults to half the button. */
  logoHeight?: number;
  /** Corner radius in px. Defaults to a circle. */
  radius?: number;
  /** Replay the formation every N ms (0 = play once on mount). */
  replayEvery?: number;
  /** Accessible name. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  /** Rendered after the svg, in the normal flow — a tooltip, for instance. */
  children?: ReactNode;
};

/* No colour and no font here: the Floor forbids a literal past the token block.
   Geometry and motion only. border-radius is deliberately absent so the host
   class (.fab) keeps owning the shape. */
const CSS =
  ".glb-btn{position:relative;display:inline-grid;place-items:center;padding:0;margin:0;border:0;background:none;cursor:pointer;" +
  "-webkit-tap-highlight-color:transparent;outline:none;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}" +
  ".glb-btn:hover{transform:translateY(-2px) scale(1.015)}" +
  ".glb-btn:active{transform:translateY(1px) scale(.95);transition-duration:.12s}" +
  ".glb-btn:focus-visible{box-shadow:0 0 0 3px var(--bg),0 0 0 5px var(--focus)}" +
  ".glb-svg{display:block;overflow:visible;pointer-events:none}" +
  ".glb-chroma{mix-blend-mode:screen}" +
  "@media (prefers-reduced-motion:reduce){.glb-btn,.glb-btn:hover,.glb-btn:active{transition:none;transform:none}}";

const GlassLogoButton = forwardRef<HTMLButtonElement, GlassLogoButtonProps>(function GlassLogoButton(
  {
    width = 54,
    height = 54,
    logoHeight,
    radius,
    replayEvery = 0,
    label,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids = {
    goo: "glb-goo-" + uid,
    clip: "glb-clip-" + uid,
    rim: "glb-rim-" + uid,
    body: "glb-body-" + uid,
    sheen: "glb-sheen-" + uid,
    sides: "glb-sides-" + uid,
    mask: "glb-mask-" + uid,
  };
  const root = useRef<SVGSVGElement | null>(null);
  const live = useRef({ hover: 0, burst: 0, start: 0, replay: 0 });

  const R = radius ?? Math.min(width, height) / 2;
  const mark = logoHeight ?? Math.min(width, height) * 0.5;

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const q = (s: string) => svg.querySelector(s) as SVGElement;
    const bevel = [...svg.querySelectorAll(".glb-bevel")] as SVGPathElement[];
    const chroma = [...svg.querySelectorAll(".glb-chroma")] as SVGPathElement[];
    const body = q(".glb-body");
    const clip = q(".glb-cliprect");
    const shell = q(".glb-shell");
    const sheen = q(".glb-sheen");
    const inner = q(".glb-inner");
    const seed = q(".glb-seed");
    const logo = q(".glb-logo");
    const offs = [...svg.querySelectorAll("feOffset")] as SVGFEOffsetElement[];
    const sides = [-1, 1].map((s) => ({
      s,
      bar: svg.querySelector(".glb-bar[data-s='" + s + "']") as SVGPathElement,
      top: svg.querySelector(".glb-drop[data-s='" + s + "'][data-e='t']") as SVGCircleElement,
      bot: svg.querySelector(".glb-drop[data-s='" + s + "'][data-e='b']") as SVGCircleElement,
    }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s = mark / 100;
    const st = live.current;
    st.start = performance.now();
    st.replay = st.start;
    let raf = 0;
    let visible = true;

    const paint = () => {
      const now = performance.now();
      if (replayEvery > 0 && now - st.replay > replayEvery) {
        st.replay = now;
        st.start = now;
      }
      const t = reduce.matches ? FORMATION_SECONDS : (now - st.start) / 1000;
      const f = formation(t, width, height, R);
      st.hover += ((svg.parentElement?.matches(":hover") ? 1 : 0) - st.hover) * 0.12;
      st.burst *= 0.93;
      const glow = reduce.matches ? 0 : Math.min(1, f.chroma + st.hover * 0.22 + st.burst);
      const m = Math.min(f.w, f.h);
      const t0 = Math.max(2, m * 0.065);
      const outer = roundRect(f.w, f.h, f.r);
      const innerPath = roundRect(f.w - t0 * 2, f.h - t0 * 2, Math.max(0, f.r - t0));
      const ring = outer + innerPath;
      for (const b of bevel) b.setAttribute("d", ring);
      body.setAttribute("d", outer);
      inner.setAttribute("d", innerPath);
      clip.setAttribute("d", innerPath);
      sheen.setAttribute("d", innerPath);
      shell.setAttribute("transform", "scale(" + f.sx + " " + f.sy + ")");
      const spread = glow * (m * 0.08);
      chroma.forEach((c, i) => {
        const dir = i === 0 ? -1 : i === 2 ? 1 : 0;
        c.setAttribute("d", outer);
        c.setAttribute("transform", "translate(" + dir * spread + " " + (i === 1 ? -spread * 0.35 : 0) + ")");
        c.style.opacity = String(Math.min(1, glow * 1.2));
        c.setAttribute("stroke-width", String(t0 * 0.9));
      });
      offs[0].setAttribute("dx", String(-glow * (m * 0.06)));
      offs[1].setAttribute("dx", String(glow * (m * 0.06)));
      logo.setAttribute("transform", "scale(" + s + ")");
      // the seed of light, which the droplets are torn out of
      seed.setAttribute("r", String(Math.max(0, 26 * f.seed * (1 - clamp01(f.bars * 1.3)))));
      for (const p of sides) {
        const piece = sidePiece(f, p.s);
        p.bar.setAttribute("d", piece.path || "M0 0");
        p.bar.setAttribute("stroke-width", String(piece.stroke));
        p.bar.style.opacity = piece.path ? "1" : "0";
        p.top.setAttribute("cx", String(piece.top[0]));
        p.top.setAttribute("cy", String(piece.top[1]));
        p.bot.setAttribute("cx", String(piece.bottom[0]));
        p.bot.setAttribute("cy", String(piece.bottom[1]));
        p.top.setAttribute("r", String(Math.max(0, piece.dropR)));
        p.bot.setAttribute("r", String(Math.max(0, piece.dropR)));
      }
      const resting = f.done && st.hover < 0.01 && st.burst < 0.01 && replayEvery <= 0;
      if (visible && !resting) raf = requestAnimationFrame(paint);
      else raf = 0;
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(svg);
    const btn = svg.parentElement!;
    const onUp = () => {
      st.burst = 0.85;
      kick();
    };
    btn.addEventListener("pointerenter", kick);
    btn.addEventListener("pointerleave", kick);
    btn.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      btn.removeEventListener("pointerenter", kick);
      btn.removeEventListener("pointerleave", kick);
      btn.removeEventListener("pointerup", onUp);
    };
  }, [width, height, mark, R, replayEvery]);

  // PAD 0: the svg paints outside its box, so the glow spills without the
  // button growing past its 54px hit target.
  const vw = width;
  const vh = height;
  const blur = Math.max(1.2, (mark / 100) * 9);
  const channel = (c: number) => {
    const rows = ["0 0 0 0 0", "0 0 0 0 0", "0 0 0 0 0"];
    rows[c] = c === 0 ? "1 0 0 0 0" : c === 1 ? "0 1 0 0 0" : "0 0 1 0 0";
    return rows.join(" ") + " 0 0 0 1 0";
  };

  return (
    <button
      type="button"
      className={"glb-btn" + (className ? " " + className : "")}
      style={style}
      aria-label={label}
      ref={ref}
      {...rest}
    >
      <style>{CSS}</style>
      <svg
        ref={root}
        className="glb-svg"
        width={vw}
        height={vh}
        viewBox={-vw / 2 + " " + -vh / 2 + " " + vw + " " + vh}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id={ids.goo} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="b" />
            <feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10" result="g" />
            <feOffset in="g" dx="0" result="gl" />
            <feOffset in="g" dx="0" result="gr" />
            <feColorMatrix in="gl" values={channel(0)} result="R" />
            <feColorMatrix in="g" values={channel(1)} result="G" />
            <feColorMatrix in="gr" values={channel(2)} result="B" />
            <feBlend in="R" in2="G" mode="screen" result="RG" />
            <feBlend in="RG" in2="B" mode="screen" />
          </filter>
          <linearGradient id={ids.rim} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="var(--glb-rim-1)" stopOpacity="0.5" />
            <stop offset="0.3" stopColor="var(--glb-rim-2)" stopOpacity="0.16" />
            <stop offset="0.75" stopColor="var(--glb-rim-3)" stopOpacity="0.14" />
            <stop offset="1" stopColor="var(--glb-rim-4)" stopOpacity="0.42" />
          </linearGradient>
          <radialGradient id={ids.body} cx="0.5" cy="0.38" r="0.75">
            <stop offset="0" stopColor="var(--glb-body-1)" />
            <stop offset="1" stopColor="var(--glb-body-2)" />
          </radialGradient>
          <linearGradient id={ids.sheen} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--glb-sheen)" stopOpacity="0.1" />
            <stop offset="0.4" stopColor="var(--glb-sheen)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={ids.sides} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.2" stopColor="#fff" />
            <stop offset="0.34" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="0.66" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="0.8" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id={ids.mask} maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill={"url(#" + ids.sides + ")"} />
          </mask>
          <clipPath id={ids.clip}>
            <path className="glb-cliprect" d="" />
          </clipPath>
        </defs>
        <g className="glb-shell">
          <path className="glb-body" d="" fill={"url(#" + ids.body + ")"} />
          <path className="glb-bevel" d="" fill={"url(#" + ids.rim + ")"} fillRule="evenodd" />
          <path className="glb-bevel" d="" fill="none" stroke="var(--glb-edge)" strokeOpacity="0.55" strokeWidth="1.4" />
          <path className="glb-inner" d="" fill="none" stroke="var(--glb-inner)" strokeOpacity="0.35" strokeWidth="1" />
          <g mask={"url(#" + ids.mask + ")"}>
            <path className="glb-chroma" d="" fill="none" stroke="var(--glb-fringe-1)" strokeWidth="5" style={{ opacity: 0 }} />
            <path className="glb-chroma" d="" fill="none" stroke="var(--glb-fringe-2)" strokeWidth="5" style={{ opacity: 0 }} />
            <path className="glb-chroma" d="" fill="none" stroke="var(--glb-fringe-3)" strokeWidth="5" style={{ opacity: 0 }} />
          </g>
          <g clipPath={"url(#" + ids.clip + ")"}>
            <path className="glb-sheen" d="" fill={"url(#" + ids.sheen + ")"} />
            <g filter={"url(#" + ids.goo + ")"}>
              <g className="glb-logo">
                <circle className="glb-seed" cx="0" cy="0" r="0" fill="var(--glb-logo)" />
                {[-1, 1].map((sd) => (
                  <g key={sd}>
                    <path
                      className="glb-bar"
                      data-s={sd}
                      d="M0 0"
                      fill="none"
                      stroke="var(--glb-logo)"
                      strokeWidth="20"
                      strokeLinecap="round"
                      style={{ opacity: 0 }}
                    />
                    <circle className="glb-drop" data-s={sd} data-e="t" r="0" fill="var(--glb-logo)" />
                    <circle className="glb-drop" data-s={sd} data-e="b" r="0" fill="var(--glb-logo)" />
                  </g>
                ))}
              </g>
            </g>
          </g>
        </g>
      </svg>
      {children}
    </button>
  );
});

export default GlassLogoButton;
