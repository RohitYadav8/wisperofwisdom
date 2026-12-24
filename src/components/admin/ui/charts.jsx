"use client";

import { useState } from "react";
import { BarChart3, Table2 } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useReducedMotion } from "motion/react";

import { Panel } from "./primitives";

export const chartColors = ["var(--a-chart-1)", "var(--a-chart-2)", "var(--a-chart-3)"];

const tick = { fill: "var(--a-muted)", fontSize: 12 };
const axis = { tickLine: false, axisLine: false, tick };
const TIMING = 800;

function TooltipCard({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const heading = payload[0].payload.full || label || payload[0].payload.name;
  return (
    <div className="adm-tooltip">
      <p className="mb-1 font-semibold">{heading}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey + entry.name} className="flex items-center gap-2 text-(--a-muted)">
          <i className="h-2 w-2 rounded-full" style={{ background: entry.payload.fill || entry.color }} />
          {entry.name}
          <b className="ml-auto pl-4 tabular-nums text-(--a-ink)">{entry.value}</b>
        </p>
      ))}
    </div>
  );
}

function Legend({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-(--a-muted)">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-2">
          <i aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: chartColors[i] }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function DataTable({ columns, rows }) {
  return (
    <div className="adm-scroll h-[260px]" tabIndex={0} role="region" aria-label="Chart data">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-(--a-muted)">
            {columns.map((column, i) => (
              <th key={column} scope="col" className={`sticky top-0 bg-(--a-card) py-2 text-xs font-semibold ${i ? "text-right" : "text-left"}`}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-(--a-line)">
              {row.map((value, i) => (
                <td key={columns[i]} className={`py-2 tabular-nums ${i ? "text-right" : ""}`}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Card around a chart: loading, error, empty and "view as table" states. */
export function ChartCard({ title, subtitle, loading, failed, empty, columns, rows, className = "", children }) {
  const [asTable, setAsTable] = useState(false);
  const ready = !loading && !failed && !empty;
  const Icon = asTable ? BarChart3 : Table2;
  const text = asTable ? "View as chart" : "View as table";
  return (
    <Panel className={`flex h-full min-w-0 flex-col p-5 sm:p-6 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="mt-0.5 text-[13px] text-(--a-muted)">{subtitle}</p>
        </div>
        {ready && (
          <button type="button" onClick={() => setAsTable((value) => !value)} aria-label={`${title}: ${text}`} title={text} className="adm-icon-btn">
            <Icon size={16} />
          </button>
        )}
      </div>
      {loading ? (
        <div role="status" className="flex h-[260px] items-end gap-3">
          <span className="sr-only">Loading</span>
          {[45, 70, 35, 85, 60, 50].map((height) => (
            <span key={height} className="adm-skeleton flex-1" style={{ height: `${height}%` }} />
          ))}
        </div>
      ) : failed || empty ? (
        <div className="grid h-[260px] place-items-center rounded-2xl border border-dashed border-(--a-line) px-6 text-center text-sm text-(--a-muted)">
          {failed ? "This data could not be loaded." : "No data to show yet."}
        </div>
      ) : asTable ? (
        <DataTable columns={columns} rows={rows} />
      ) : (
        children
      )}
    </Panel>
  );
}

/* Stacked columns, one per month. series: { key, name }[] */
export function StackedColumns({ data, series }) {
  const still = useReducedMotion();
  return (
    <div className="flex flex-1 flex-col gap-4">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 6, right: 4, left: -22, bottom: 0 }} barCategoryGap="32%">
          <CartesianGrid vertical={false} stroke="var(--a-line)" />
          <XAxis dataKey="label" {...axis} interval="preserveStartEnd" minTickGap={14} />
          <YAxis allowDecimals={false} {...axis} />
          <Tooltip content={<TooltipCard />} cursor={{ fill: "var(--a-muted)", fillOpacity: 0.1, stroke: "none" }} />
          {series.map((item, i) => (
            <Bar key={item.key} dataKey={item.key} name={item.name} stackId="all" fill={chartColors[i]} stroke="var(--a-card)" strokeWidth={1.5} maxBarSize={26} radius={3} isAnimationActive={!still} animationDuration={TIMING} />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <Legend items={series.map((item) => item.name)} />
    </div>
  );
}

export function TrendArea({ data, name }) {
  const still = useReducedMotion();
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 6, right: 8, left: -22, bottom: 0 }}>
        <defs>
          <linearGradient id="adm-area" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--a-chart-1)" stopOpacity={0.32} />
            <stop offset="1" stopColor="var(--a-chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--a-line)" />
        <XAxis dataKey="label" {...axis} interval="preserveStartEnd" minTickGap={14} />
        <YAxis allowDecimals={false} {...axis} />
        <Tooltip content={<TooltipCard />} cursor={{ stroke: "var(--a-muted)", strokeDasharray: "4 4" }} />
        <Area type="monotone" dataKey="value" name={name} stroke="var(--a-chart-1)" strokeWidth={2} fill="url(#adm-area)" activeDot={{ r: 5, stroke: "var(--a-card)", strokeWidth: 2 }} isAnimationActive={!still} animationDuration={TIMING} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function Donut({ data, label }) {
  const still = useReducedMotion();
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const slices = data.map((item, i) => ({ ...item, fill: chartColors[i] }));
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={slices} dataKey="value" nameKey="name" innerRadius={66} outerRadius={92} startAngle={90} endAngle={-270} stroke="var(--a-card)" strokeWidth={3} isAnimationActive={!still} animationDuration={TIMING}>
              {slices.map((slice) => (
                <Cell key={slice.name} fill={slice.fill} />
              ))}
            </Pie>
            <Tooltip content={<TooltipCard />} wrapperStyle={{ zIndex: 2 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className="text-3xl font-semibold tabular-nums">{total}</span>
          <span className="text-xs text-(--a-muted)">{label}</span>
        </div>
      </div>
      <ul className="space-y-2.5 text-sm">
        {slices.map((slice) => (
          <li key={slice.name} className="flex items-center gap-2.5">
            <i aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: slice.fill }} />
            <span className="text-(--a-muted)">{slice.name}</span>
            <span className="ml-auto font-semibold tabular-nums">{slice.value}</span>
            <span className="w-11 text-right text-(--a-muted) tabular-nums">{Math.round((slice.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RatingBars({ data }) {
  const still = useReducedMotion();
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 34, left: 0, bottom: 0 }}>
        <XAxis type="number" hide allowDecimals={false} />
        <YAxis type="category" dataKey="label" width={58} {...axis} />
        <Tooltip content={<TooltipCard />} cursor={{ fill: "var(--a-muted)", fillOpacity: 0.1, stroke: "none" }} />
        <Bar dataKey="value" name="Reviews" fill="var(--a-star)" maxBarSize={18} radius={[0, 4, 4, 0]} label={{ position: "right", fill: "var(--a-ink)", fontSize: 13 }} isAnimationActive={!still} animationDuration={TIMING} />
      </BarChart>
    </ResponsiveContainer>
  );
}

/* Decorative: the same numbers are in the charts below it. */
export function Sparkline({ data }) {
  const width = 200;
  const max = Math.max(...data.map((point) => point.value), 1);
  const points = data.map((point, i) => `${((i / (data.length - 1)) * width).toFixed(1)},${(32 - (point.value / max) * 28).toFixed(1)}`);
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 34`} preserveAspectRatio="none" className="h-9 w-full">
      <polygon points={`0,34 ${points.join(" ")} ${width},34`} fill="var(--a-chart-1)" fillOpacity="0.12" />
      <polyline points={points.join(" ")} fill="none" stroke="var(--a-chart-1)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
