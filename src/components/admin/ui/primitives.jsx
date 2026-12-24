"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Search, X } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

/* ---------- page ---------- */

/* Page entrance. Children marked with Item follow each other in. */
export function Page({ children }) {
  return (
    <motion.div
      className="space-y-6"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {children}
    </motion.div>
  );
}

const rise = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } };

export function Item({ children, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag variants={rise} className={className}>
      {children}
    </Tag>
  );
}

export function PageHeader({ eyebrow, title, description, badge, actions }) {
  return (
    <Item as="header" className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-(--a-primary)">{eyebrow}</div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="adm-serif text-[32px] font-semibold leading-tight tracking-[-0.02em] sm:text-[40px]">{title}</h1>
          {badge}
        </div>
        <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-(--a-muted)">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-3 max-sm:*:flex-1">{actions}</div>}
    </Item>
  );
}

export function Panel({ children, className = "", ...rest }) {
  return (
    <section className={`adm-card ${className}`} {...rest}>
      {children}
    </section>
  );
}

/* ---------- messages ---------- */

export function Notice({ type = "error", children, onClose }) {
  const isError = type === "error";
  const Icon = isError ? AlertCircle : CheckCircle2;
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      role={isError ? "alert" : "status"}
      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${isError ? "adm-tone-err" : "adm-tone-ok"} border-[color-mix(in_srgb,var(--tone)_30%,transparent)] bg-[color-mix(in_srgb,var(--tone)_9%,var(--a-card))] text-(--tone)`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{children}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss message" className="adm-close grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg">
          <X size={17} />
        </button>
      )}
    </motion.div>
  );
}

/* ---------- numbers ---------- */

export function CountUp({ value }) {
  const reduced = useReducedMotion();
  const count = useMotionValue(0);
  const text = useTransform(count, (n) => Math.round(n).toLocaleString("en-GB"));

  useEffect(() => {
    if (reduced) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 0.8, ease });
    return () => controls.stop();
  }, [count, reduced, value]);

  return <motion.span>{text}</motion.span>;
}

const tones = {
  blue: ["#2563eb", "#3b82f6"],
  violet: ["#4f46e5", "#8b5cf6"],
  cyan: ["#2563eb", "#0891b2"],
  green: ["#0f766e", "#16a34a"],
  amber: ["#b45309", "#d97706"],
  red: ["#be123c", "#dc2626"],
};

export function IconTile({ icon: Icon, tone = "blue", className = "h-11 w-11 rounded-2xl", size = 20 }) {
  const [from, to] = tones[tone];
  return (
    <span aria-hidden="true" className={`adm-tile ${className}`} style={{ "--from": from, "--to": to }}>
      <Icon size={size} strokeWidth={1.9} />
    </span>
  );
}

export function StatCard({ title, value, description, icon, tone, loading, note, children }) {
  return (
    <Item as="article" className="min-w-0">
      <div className="adm-card adm-lift flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[13px] font-medium text-(--a-muted)">{title}</p>
          <IconTile icon={icon} tone={tone} />
        </div>
        <div className="mt-1 flex min-h-11 items-end text-[38px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
          {loading ? <span className="adm-skeleton h-9 w-20" /> : <CountUp value={value} />}
        </div>
        {description && <p className="mt-2 text-[13px] text-(--a-muted)">{description}</p>}
        {!loading && note && <div className="mt-2 text-[12.5px] text-(--a-muted)">{note}</div>}
        {!loading && children && <div className="mt-auto pt-3">{children}</div>}
      </div>
    </Item>
  );
}

export function StatGrid({ children, columns = 4 }) {
  return (
    <motion.section
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      className={`grid gap-4 sm:grid-cols-2 lg:gap-5 ${columns === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}
    >
      {children}
    </motion.section>
  );
}

/* ---------- status ---------- */

export function Badge({ tone, icon: Icon, dot = !Icon, children }) {
  return (
    <span className={`adm-badge ${tone ? `adm-tone-${tone}` : ""}`}>
      {dot && <i aria-hidden="true" />}
      {Icon && <Icon size={12} />}
      {children}
    </span>
  );
}

export function Avatar({ children, className = "h-10 w-10 rounded-full text-sm" }) {
  return (
    <span aria-hidden="true" className={`adm-tile font-bold ${className}`}>
      {children}
    </span>
  );
}

/* ---------- filters ---------- */

export function SearchField({ value, onChange, placeholder, type = "text", className = "" }) {
  return (
    <div className={`adm-field relative w-full ${className}`}>
      <Search size={17} className="adm-field-icon" />
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} aria-label={placeholder} className="adm-input has-icon" />
    </div>
  );
}

export function SelectField({ children, className = "", wrapClass = "", ...rest }) {
  return (
    <div className={`relative ${wrapClass}`}>
      <select className={`adm-input ${className}`} {...rest}>
        {children}
      </select>
      <ChevronDown size={15} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--a-muted)" />
    </div>
  );
}

/* Filter tabs with a sliding highlight. options: [value, label][] */
export function Segments({ id, options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1 rounded-2xl border border-(--a-line) bg-(--a-surface) p-1">
      {options.map(([key, text]) => {
        const active = key === value;
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(key)}
            className={`relative min-h-10 flex-1 cursor-pointer whitespace-nowrap rounded-xl px-4 text-[13px] font-semibold transition-colors duration-200 ${active ? "text-white" : "text-(--a-muted) hover:text-(--a-primary)"}`}
          >
            {active && (
              <motion.span
                layoutId={id}
                transition={{ duration: 0.25, ease }}
                className="absolute inset-0 rounded-xl bg-linear-to-r from-[#2563eb] to-[#7c3aed]"
              />
            )}
            <span className="relative">{text}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- table ---------- */

/* columns: string | { label, right }. Turns into cards when space is short (admin.css). */
export function Table({ columns, children }) {
  return (
    <div className="adm-table-wrap">
      <table role="table" className="adm-table">
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((column) => {
              const { label, right } = typeof column === "string" ? { label: column } : column;
              return (
                <th key={label} role="columnheader" scope="col" className={right ? "is-right" : ""}>
                  {label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody role="rowgroup">{children}</tbody>
      </table>
    </div>
  );
}

export function Row({ children }) {
  return <tr role="row">{children}</tr>;
}

export function Cell({ label, right, className = "", children }) {
  return (
    <td role="cell" data-label={label} className={`${right ? "is-right" : ""} ${className}`}>
      <div className="min-w-0">{children}</div>
    </td>
  );
}

export function TableSkeleton({ label, rows = 5 }) {
  return (
    <div role="status" className="space-y-3 p-5">
      <p className={label ? "pb-1 text-sm text-(--a-muted)" : "sr-only"}>{label || "Loading"}</p>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-4 py-2">
          <span className="adm-skeleton h-10 w-10 shrink-0 !rounded-full" />
          <span className="adm-skeleton h-4 flex-1" />
          <span className="adm-skeleton hidden h-4 w-1/4 sm:block" />
          <span className="adm-skeleton h-4 w-16" />
        </div>
      ))}
    </div>
  );
}

export function Empty({ icon, title, children }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center px-6 py-12 text-center">
      <IconTile icon={icon} className="h-14 w-14 rounded-[20px]" size={25} />
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      {children && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-(--a-muted)">{children}</p>}
    </div>
  );
}

/* ---------- forms ---------- */

/* Label wraps the control unless htmlFor is given. */
export function Field({ label, required, htmlFor, icon: Icon, hint, className = "", children }) {
  const Label = htmlFor ? "div" : "label";
  const Text = htmlFor ? "label" : "span";
  return (
    <Label className={`adm-field block ${className}`}>
      <Text {...(htmlFor && { htmlFor })} className="mb-2 block text-[13px] font-semibold">
        {label}
        {required && <span className="ml-1 text-(--a-err)">*</span>}
      </Text>
      <span className="relative block">
        {Icon && <Icon size={17} className="adm-field-icon" />}
        {children}
      </span>
      {hint && <span className="mt-2 block text-xs leading-relaxed text-(--a-muted)">{hint}</span>}
    </Label>
  );
}

export function CheckCard({ checked, onChange, title, description }) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition-colors duration-200 ${checked ? "border-(--a-primary) bg-(--a-surface)" : "border-(--a-line) hover:border-(--a-primary)"}`}
    >
      <span>
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-0.5 block text-xs text-(--a-muted)">{description}</span>
      </span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="adm-check" />
    </label>
  );
}

/* Label and value pair in the detail drawers. */
export function Detail({ label, icon: Icon, boxed, children }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-(--a-muted)">{label}</p>
      <div
        className={
          boxed
            ? "mt-2 whitespace-pre-wrap rounded-2xl border border-(--a-line) bg-(--a-surface) p-4 text-sm leading-relaxed [overflow-wrap:anywhere]"
            : "mt-1.5 flex items-center gap-2 text-sm font-medium [overflow-wrap:anywhere]"
        }
      >
        {Icon && <Icon size={15} className="shrink-0 text-(--a-primary)" />}
        {boxed ? children : <span className="min-w-0">{children}</span>}
      </div>
    </div>
  );
}
