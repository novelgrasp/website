"use client";

import { useId, useState } from "react";
import { contactAngle, contacts, frictionAngle, outline, toRad } from "@/lib/grasp";

const W = 400;
const H = 270;

// Rounded so server and browser markup agree regardless of trig precision.
const r = (n: number) => Math.round(n * 100) / 100;

/* (a) The grasp */

const SCALE = 76;

function GraspPanel({
  angle,
  mu,
  holds,
}: {
  angle: number;
  mu: number;
  holds: boolean;
}) {
  const { left, right } = contacts(angle);
  // Keep the jaws centred: shift the object by the midpoint of the contacts.
  const mid = (left.x + right.x) / 2;
  const sx = (x: number) => r(W / 2 + (x - mid) * SCALE);
  const sy = (y: number) => r(H / 2 - y * SCALE);

  const body = outline(angle)
    .map((p) => `${sx(p.x)},${sy(p.y)}`)
    .join(" ");
  const reach = 92;
  const spread = reach * Math.tan(toRad(frictionAngle(mu)));
  const cone = (x: number, y: number, dir: 1 | -1) =>
    `${x},${y} ${x + dir * reach},${r(y - spread)} ${x + dir * reach},${r(y + spread)}`;

  const L = { x: sx(left.x), y: sy(left.y) };
  const R = { x: sx(right.x), y: sy(right.y) };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Two flat jaws closing on a rounded object turned to ${angle} degrees. The line joining the contacts is ${holds ? "inside" : "outside"} the friction cones.`}
      className="block w-full"
    >
      {/* fingers and pads */}
      <g fill="var(--color-page)" stroke="var(--color-ink)" strokeWidth="1.5">
        <rect x={-4} y={H / 2 - 20} width={r(L.x - 8)} height={40} />
        <rect x={r(R.x + 12)} y={H / 2 - 20} width={W} height={40} />
      </g>
      <g fill="var(--color-ink)">
        <rect x={r(L.x - 12)} y={H / 2 - 62} width={12} height={124} />
        <rect x={R.x} y={H / 2 - 62} width={12} height={124} />
      </g>

      <polygon
        points={body}
        fill="var(--color-page)"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
      />

      <g fill="var(--color-blue)" fillOpacity="0.16">
        <polygon points={cone(L.x, L.y, 1)} />
        <polygon points={cone(R.x, R.y, -1)} />
      </g>

      <line
        x1={L.x}
        y1={L.y}
        x2={R.x}
        y2={R.y}
        stroke="var(--color-blue)"
        strokeWidth="2"
        strokeDasharray={holds ? undefined : "5 5"}
      />
      <circle cx={L.x} cy={L.y} r="4.5" fill="var(--color-blue)" />
      <circle cx={R.x} cy={R.y} r="4.5" fill="var(--color-blue)" />
    </svg>
  );
}

/* (b) Contact-line angle over every orientation */

const PLOT = { x0: 42, x1: 388, y0: 226, y1: 20 };
const MAX = 30;
const px = (deg: number) => r(PLOT.x0 + (deg / 180) * (PLOT.x1 - PLOT.x0));
const py = (a: number) => r(PLOT.y0 - (a / MAX) * (PLOT.y0 - PLOT.y1));

const samples = Array.from({ length: 181 }, (_, deg) => contactAngle(deg));
const curve = samples.map((a, deg) => `${px(deg)},${py(a)}`).join(" ");

function stableSpans(limit: number): [number, number][] {
  const spans: [number, number][] = [];
  let start: number | null = null;
  samples.forEach((a, deg) => {
    if (a <= limit && start === null) start = deg;
    if (start !== null && (a > limit || deg === 180)) {
      spans.push([start, a > limit ? deg - 1 : deg]);
      start = null;
    }
  });
  return spans;
}

function AnglePanel({ angle, limit }: { angle: number; limit: number }) {
  const current = contactAngle(angle);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Plot of contact-line angle against object orientation from 0 to 180 degrees. The friction limit is ${limit.toFixed(1)} degrees and the current angle is ${current.toFixed(1)} degrees.`}
      className="block w-full font-sans text-[13px]"
    >
      {stableSpans(limit).map(([a, b]) => (
        <rect
          key={a}
          x={px(a)}
          y={PLOT.y1}
          width={r(px(b) - px(a))}
          height={PLOT.y0 - PLOT.y1}
          fill="var(--color-blue)"
          fillOpacity="0.12"
        />
      ))}

      <g stroke="var(--color-ink)" strokeWidth="1">
        <line x1={PLOT.x0} y1={PLOT.y0} x2={PLOT.x1} y2={PLOT.y0} />
        <line x1={PLOT.x0} y1={PLOT.y0} x2={PLOT.x0} y2={PLOT.y1} />
        {[0, 45, 90, 135, 180].map((d) => (
          <line key={d} x1={px(d)} x2={px(d)} y1={PLOT.y0} y2={PLOT.y0 + 5} />
        ))}
        {[0, 10, 20, 30].map((a) => (
          <line key={a} x1={PLOT.x0 - 5} x2={PLOT.x0} y1={py(a)} y2={py(a)} />
        ))}
      </g>
      <g fill="var(--color-slate)">
        {[0, 45, 90, 135, 180].map((d) => (
          <text
            key={d}
            x={px(d)}
            y={PLOT.y0 + 20}
            textAnchor={d === 180 ? "end" : "middle"}
          >
            {d}°
          </text>
        ))}
        {[0, 10, 20, 30].map((a) => (
          <text key={a} x={PLOT.x0 - 9} y={py(a) + 4.5} textAnchor="end">
            {a}°
          </text>
        ))}
        <text x={(PLOT.x0 + PLOT.x1) / 2} y={H - 6} textAnchor="middle">
          Object orientation
        </text>
      </g>

      <line
        x1={PLOT.x0}
        x2={PLOT.x1}
        y1={py(limit)}
        y2={py(limit)}
        stroke="var(--color-ink)"
        strokeDasharray="4 4"
      />
      <polyline
        points={curve}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="1.75"
      />
      <line
        x1={px(angle)}
        x2={px(angle)}
        y1={PLOT.y0}
        y2={py(current)}
        stroke="var(--color-blue)"
        strokeWidth="1.5"
      />
      <circle cx={px(angle)} cy={py(current)} r="5" fill="var(--color-blue)" />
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

/** An interactive, textbook demonstration of when a two-jaw grasp is stable. */
export function GraspFigure() {
  const [angle, setAngle] = useState(20);
  const [mu, setMu] = useState(0.3);
  const limit = frictionAngle(mu);
  const holds = contactAngle(angle) <= limit;

  return (
    <figure>
      <div className="bg-plate">
        <div className="grid sm:grid-cols-2">
          <div className="flex items-center">
            <GraspPanel angle={angle} mu={mu} holds={holds} />
          </div>
          <div className="border-rule border-t px-3 pt-3 pb-3 sm:border-t-0 sm:border-l">
            <p className="text-slate pl-2 text-[0.8125rem]">
              Angle of the contact line
            </p>
            <AnglePanel angle={angle} limit={limit} />
          </div>
        </div>
        <div className="border-rule grid items-start gap-x-8 gap-y-3 border-t px-4 py-4 sm:grid-cols-[1fr_1fr_8.5rem]">
          <Control
            label="Object orientation"
            value={angle}
            display={`${angle}°`}
            min={0}
            max={180}
            step={1}
            onChange={setAngle}
          />
          <Control
            label="Friction coefficient"
            value={mu}
            display={mu.toFixed(2)}
            min={0.1}
            max={0.5}
            step={0.01}
            onChange={setMu}
          />
          <output className="text-ui font-semibold">
            {holds ? "The grasp holds" : "The object slips"}
          </output>
        </div>
      </div>
      <figcaption className="text-slate mt-3 max-w-[46rem] font-serif text-base leading-normal">
        A parallel-jaw grasp in the plane. It holds when the line joining the two
        contacts lies inside both friction cones, the shaded wedges. The plot shows that
        line&rsquo;s angle at every orientation, with the friction limit dashed and the
        stable orientations shaded. This is a textbook condition (Nguyen, 1988) shown
        for illustration, not a result of the laboratory.
      </figcaption>
    </figure>
  );
}
