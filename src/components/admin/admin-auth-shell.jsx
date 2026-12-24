"use client";

import Image from "next/image";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

/* Line drawing of an open book, decoration only. */
function BookArt({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 170" fill="none" className={`pointer-events-none absolute ${className}`}>
      <defs>
        <linearGradient id="adm-book" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--a-primary)" />
          <stop offset="1" stopColor="var(--a-secondary)" />
        </linearGradient>
      </defs>
      <g stroke="url(#adm-book)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 38C96 18 56 14 18 22v112c38-8 78-4 102 16 24-20 64-24 102-16V22c-38-8-78-4-102 16Z" fill="var(--a-card)" fillOpacity=".55" />
        <path d="M120 38v112" />
        <path d="M38 48c22-3 44 0 62 9M38 70c22-3 44 0 62 9M38 92c22-3 44 0 62 9M202 48c-22-3-44 0-62 9M202 70c-22-3-44 0-62 9M202 92c-22-3-44 0-62 9" opacity=".5" />
      </g>
    </svg>
  );
}

/* Shared background + card for the admin login, forgot-password and reset-password pages. */
export function AdminAuthShell({ title, subtitle, children }) {
  return (
    <main className="adm-page flex items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div aria-hidden="true" className="adm-aurora"><i /><i /><i /></div>
      <BookArt className="-left-10 bottom-[8%] w-72 -rotate-12 opacity-60 max-lg:hidden xl:left-[6%]" />
      <BookArt className="-right-8 top-[10%] w-60 rotate-12 opacity-60 max-lg:hidden xl:right-[8%]" />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease }}
        className="adm-card adm-card-glass w-full max-w-[460px] !rounded-[30px] p-6 sm:p-9"
      >
        <div className="mb-7 flex justify-center">
          <Image src="/light-logo.png" alt="Whispers of Wisdom" width={220} height={118} loading="eager" className="h-auto w-[175px] object-contain dark:hidden" />
          <Image src="/logo-dark.png" alt="Whispers of Wisdom" width={220} height={118} loading="eager" className="hidden h-auto w-[175px] object-contain dark:block" />
        </div>
        <div className="mb-8 text-center">
          <h1 className="adm-serif text-[32px] font-semibold tracking-[-0.02em]">{title}</h1>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-linear-to-r from-[#2563eb] to-[#7c3aed]" />
          {subtitle && <p className="mt-4 text-sm leading-relaxed text-(--a-muted)">{subtitle}</p>}
        </div>
        {children}
      </motion.div>
    </main>
  );
}
