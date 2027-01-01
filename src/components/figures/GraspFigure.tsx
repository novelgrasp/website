"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import {
  contactAngle,
  contacts,
  frictionAngle,
  outline,
  restingAngle,
  stableArcs,
  toDeg,
  toRad,
  wrap,
} from "@/lib/grasp";

const W = 440;
const H = 430;
const CX = W / 2;
const CY = 242;
const SCALE = 80;
const RING = 168;

// Rounded so server and browser markup agree regardless of trig precision.
const r = (n: number) => Math.round(n * 100) / 100;

/** Point on the ring. Zero is at the bottom, and angles run counterclockwise. */
const onRing = (deg: number) => {
  const a = toRad(deg - 90);
  return { x: r(CX + RING * Math.cos(a)), y: r(CY - RING * Math.sin(a)) };
};

function arc([start, end]: [number, number]) {
  // Split in two so that a full circle still draws.
  const [a, b, c] = [start, (start + end) / 2, end].map(onRing);
  const seg = (p: { x: number; y: number }) => `A${RING} ${RING} 0 0 0 ${p.x} ${p.y}`;
  return `M${a.x} ${a.y}${seg(b)}${seg(c)}`;
}

/**
 * One finger, drawn for the right side and mirrored for the left. `d` is the
 * distance from the centre line to the flat contact face. The elbow opens and
 * closes with it.
 */
function Finger({ side, d }: { side: 1 | -1; d: number }) {
  const elbow = { x: r(d * 0.55 + 82), y: 136 };
  const link = `M36 60L${elbow.x} ${elbow.y}`;
  const tip = [
    `M${r(elbow.x - 14)} ${elbow.y + 4}`,
    `C${r(elbow.x - 18)} ${elbow.y + 34} ${d} ${CY - 84} ${d} ${CY - 52}`,
    `L${d} ${CY + 52}`,
    `C${d} ${CY + 66} ${r(d + 13)} ${CY + 66} ${r(d + 15)} ${CY + 52}`,
    `C${r(d + 24)} ${CY} ${r(elbow.x + 20)} ${elbow.y + 50} ${r(elbow.x + 14)} ${elbow.y - 2}`,
    `A14 14 0 0 0 ${r(elbow.x - 14)} ${elbow.y + 4}Z`,
  ].join("");

  return (
    <g transform={`translate(${CX} 0) scale(${side} 1)`} strokeLinecap="round">
      <path d={link} stroke="var(--color-page)" strokeWidth="32" />
      <path
        d={tip}
        fill="var(--color-ink)"
        stroke="var(--color-page)"
        strokeWidth="10"
        paintOrder="stroke"
        strokeLinejoin="round"
      />
      <path d={link} stroke="var(--color-ink)" strokeWidth="20" />
      <circle cx={elbow.x} cy={elbow.y} r="4.5" fill="var(--color-page)" />
    </g>
  );
}

/** Wrist and palm, with the two finger bases. */
function Palm() {
  return (
    <g transform={`translate(${CX} 0)`}>
      <path
        d="M-22 4H22Q27 4 27 9V22Q27 30 36 33Q58 40 58 60Q58 80 38 80H-38Q-58 80 -58 60Q-58 40 -36 33Q-27 30 -27 22V9Q-27 4 -22 4Z"
        fill="var(--color-ink)"
      />
      <path d="M-27 21H27" stroke="var(--color-page)" strokeWidth="2.5" />
      <circle cx="-36" cy="60" r="4.5" fill="var(--color-page)" />
      <circle cx="36" cy="60" r="4.5" fill="var(--color-page)" />
    </g>
  );
}

function Gripper({
  angle,
  mu,
  holds,
  onTurn,
  onGrab,
  onRelease,
}: {
  angle: number;
  mu: number;
  holds: boolean;
  onTurn: (delta: number) => void;
  onGrab: () => void;
  onRelease: () => void;
}) {
  const clip = useId();
  const svg = useRef<SVGSVGElement>(null);
  const last = useRef<number | null>(null);

  const { left, right } = contacts(angle);
  // Keep the jaws centred: shift the object by the midpoint of the contacts.
  const mid = (left.x + right.x) / 2;
  const sx = (x: number) => r(CX + (x - mid) * SCALE);
  const sy = (y: number) => r(CY - y * SCALE);
  const L = { x: sx(left.x), y: sy(left.y) };
  const R = { x: sx(right.x), y: sy(right.y) };
  const body = `M${outline(angle)
    .map((p) => `${sx(p.x)} ${sy(p.y)}`)
    .join("L")}Z`;

  const limit = frictionAngle(mu);
  const reach = 84;
  const cone = (p: { x: number; y: number }, dir: 1 | -1) => {
    const dx = dir * reach * Math.cos(toRad(limit));
    const dy = reach * Math.sin(toRad(limit));
    return `M${p.x} ${p.y}L${r(p.x + dx)} ${r(p.y - dy)}A${reach} ${reach} 0 0 ${dir === 1 ? 1 : 0} ${r(p.x + dx)} ${r(p.y + dy)}Z`;
  };

  const bearing = (e: PointerEvent) => {
    const box = svg.current!.getBoundingClientRect();
    const k = W / box.width;
    return toDeg(
      Math.atan2(CY - (e.clientY - box.top) * k, (e.clientX - box.left) * k - CX),
    );
  };
  const release = () => {
    if (last.current === null) return;
    last.current = null;
    onRelease();
  };

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`A two-finger gripper holding a pebble turned to ${Math.round(angle)} degrees. The line joining the contacts is ${holds ? "inside" : "outside"} the friction cones.`}
      className="mx-auto block w-full max-w-[26rem] select-none"
    >
      {/* The ring passes behind the hand, so it is only drawn below the palm. */}
      <clipPath id={`${clip}-ring`}>
        <rect y="112" width={W} height={H} />
      </clipPath>
      <g clipPath={`url(#${clip}-ring)`}>
        <circle cx={CX} cy={CY} r={RING} fill="none" stroke="var(--color-rule)" />
        {stableArcs(limit).map((span, i) => (
          <path
            key={i}
            d={arc(span)}
            fill="none"
            stroke="color-mix(in srgb, var(--color-blue) 30%, var(--color-page))"
            strokeWidth="9"
            strokeLinecap="round"
          />
        ))}
        {[angle, angle + 180].map((a, i) => {
          const p = onRing(a);
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="6.5"
              fill={holds ? "var(--color-blue)" : "var(--color-page)"}
              stroke="var(--color-blue)"
              strokeWidth="2.5"
            />
          );
        })}
      </g>

      <Finger side={-1} d={r(CX - L.x)} />
      <Finger side={1} d={r(R.x - CX)} />
      <Palm />

      <g
        className="cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = bearing(e);
          onGrab();
        }}
        onPointerMove={(e) => {
          if (last.current === null) return;
          const now = bearing(e);
          // Shortest way round, so crossing the branch cut does not jump.
          onTurn(wrap(now - last.current + 180) - 180);
          last.current = now;
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <clipPath id={clip}>
          <path d={body} />
        </clipPath>
        <path
          d={body}
          fill="var(--color-plate)"
          stroke="var(--color-ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g clipPath={`url(#${clip})`} fill="var(--color-blue)" fillOpacity="0.2">
          <path d={cone(L, 1)} />
          <path d={cone(R, -1)} />
        </g>
        <line
          x1={L.x}
          y1={L.y}
          x2={R.x}
          y2={R.y}
          stroke="var(--color-blue)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={holds ? undefined : "1 8"}
        />
      </g>
      <g fill="var(--color-blue)" stroke="var(--color-page)" strokeWidth="2">
        <circle cx={L.x} cy={L.y} r="6" />
        <circle cx={R.x} cy={R.y} r="6" />
      </g>
    </svg>
  );
}

function Control({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="text-ui grid grid-cols-[1fr_auto] gap-x-3">
      <label htmlFor={id}>{label}</label>
      <span>{display}</span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="col-span-2 h-7 w-full cursor-pointer"
      />
    </div>
  );
}

/** An interactive, textbook demonstration of when a two-finger grasp is stable. */
export function GraspFigure() {
  const [angle, setAngle] = useState(22);
  const [mu, setMu] = useState(0.3);
  const [dragging, setDragging] = useState(false);
  // Counts direct input, so that the slip below never restarts itself.
  const [touched, setTouched] = useState(0);
  const latest = useRef(angle);
  latest.current = angle;

  const limit = frictionAngle(mu);
  const holds = contactAngle(angle) <= limit;

  const turnTo = (deg: number) => {
    setAngle(wrap(deg));
    setTouched((n) => n + 1);
  };

  // Left alone in an unstable grasp, the object slips until friction holds it.
  useEffect(() => {
    const from = latest.current;
    if (dragging || touched === 0 || contactAngle(from) <= limit) return;
    const to = restingAngle(from, limit);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = still ? 0 : 350 + Math.abs(to - from) * 9;
    let frame = 0;
    const wait = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
        // Starts slowly as the contact breaks, then eases to rest.
        setAngle(wrap(from + (to - from) * t * t * (3 - 2 * t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, 900);
    return () => {
      clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, [dragging, touched, limit]);

  return (
    <figure>
      <div className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-[1.25fr_1fr]">
        <Gripper
          angle={angle}
          mu={mu}
          holds={holds}
          onTurn={(delta) => turnTo(latest.current + delta)}
          onGrab={() => setDragging(true)}
          onRelease={() => setDragging(false)}
        />
        <div>
          <output className="text-heading block font-semibold">
            {holds ? "The grasp holds" : "The object slips"}
          </output>
          <p className="text-slate mt-1 mb-6 font-serif text-base">
            Drag the object to turn it, or use the sliders.
          </p>
          <div className="space-y-3">
            <Control
              label="Object orientation"
              value={Math.round(angle) % 360}
              display={`${Math.round(angle) % 360}°`}
              min={0}
              max={359}
              step={1}
              onChange={turnTo}
            />
            <Control
              label="Friction coefficient"
              value={mu}
              display={mu.toFixed(2)}
              min={0.1}
              max={0.5}
              step={0.01}
              onChange={(value) => {
                setMu(value);
                setTouched((n) => n + 1);
              }}
            />
          </div>
        </div>
      </div>
      <figcaption className="text-slate mt-6 max-w-[42rem] font-serif text-base leading-normal">
        A two-finger grasp, seen in the plane. It holds when the line joining the
        contacts lies inside both friction cones, the shaded wedges. Blue arcs on the
        ring mark the orientations that hold. Elsewhere, squeezing turns the object
        toward its narrow side until friction catches it. This is a textbook condition
        (Nguyen, 1988) shown for illustration, not a result of the laboratory.
      </figcaption>
    </figure>
  );
}
