"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { LogOut, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { handleLogout, isActive, sidebarItems } from "./admin-nav";
import { useDialogFocus } from "./ui/dialog";

const rowClass =
  "group relative flex min-h-12 w-full cursor-pointer items-center gap-3.5 rounded-2xl px-3.5 text-[14.5px] font-medium transition-colors duration-200";

function SidebarContent({ collapsed, onClose, close, highlight }) {
  const pathname = usePathname();
  const [tip, setTip] = useState(null);

  /* Labels appear beside the icons when the sidebar is collapsed. */
  const tipProps = (label) =>
    collapsed
      ? {
          "aria-label": label,
          onMouseEnter: (e) => showTip(e, label),
          onFocus: (e) => showTip(e, label),
          onMouseLeave: () => setTip(null),
          onBlur: () => setTip(null),
        }
      : {};
  function showTip(event, label) {
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, left: box.right + 12, top: box.top + box.height / 2 });
  }

  return (
    <>
      <div className={`flex h-24 shrink-0 items-center border-b border-(--a-line) ${collapsed ? "justify-center px-2" : "justify-between px-5"}`}>
        <Link href="/admin/dashboard" onClick={onClose} className="block">
          <Image src="/light-logo.png" alt="Whispers of Wisdom" width={190} height={102} loading="eager" className={`h-auto object-contain dark:hidden ${collapsed ? "w-16" : "w-[128px]"}`} />
          <Image src="/logo-dark.png" alt="Whispers of Wisdom" width={190} height={102} loading="eager" className={`hidden h-auto object-contain dark:block ${collapsed ? "w-16" : "w-[128px]"}`} />
        </Link>
        {close && (
          <button type="button" onClick={onClose} aria-label="Close sidebar" className="adm-icon-btn adm-close">
            <X size={18} />
          </button>
        )}
      </div>

      <nav aria-label="Admin Menu" onScroll={() => setTip(null)} className="adm-scroll flex-1 px-3.5 py-5">
        <p className={collapsed ? "sr-only" : "mb-3 px-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-(--a-muted)"}>Admin Menu</p>
        <div className="space-y-1.5">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                {...tipProps(item.label)}
                className={`${rowClass} ${collapsed ? "justify-center !px-0" : ""} ${active ? "text-white" : "text-(--a-muted) hover:bg-(--a-surface) hover:text-(--a-primary)"}`}
              >
                {active && (
                  <motion.span
                    layoutId={highlight}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-2xl bg-linear-to-r from-[#2563eb] to-[#7c3aed] shadow-[0_12px_24px_-14px_rgba(79,70,229,0.9)]"
                  />
                )}
                <Icon size={19} className="relative shrink-0" strokeWidth={active ? 2.2 : 1.9} />
                {!collapsed && <span className="relative truncate">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="shrink-0 border-t border-(--a-line) p-3.5">
        <button
          type="button"
          onClick={handleLogout}
          {...tipProps("Logout")}
          className={`${rowClass} ${collapsed ? "justify-center !px-0" : ""} text-(--a-err) hover:bg-[color-mix(in_srgb,var(--a-err)_10%,transparent)]`}
        >
          <LogOut size={19} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {collapsed && tip && (
        <span role="presentation" className="adm-tip" style={{ left: tip.left, top: tip.top }}>
          {tip.label}
        </span>
      )}
    </>
  );
}

function MobileDrawer({ onClose }) {
  const panel = useRef(null);
  useDialogFocus(panel, onClose);
  return (
    <div className="fixed inset-0 z-[80] lg:hidden">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-[#020617]/55 backdrop-blur-sm"
      />
      <motion.aside
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Admin Menu"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 left-0 flex w-[min(18.5rem,86vw)] flex-col border-r border-(--a-line) bg-(--a-sidebar) !outline-none"
      >
        <SidebarContent onClose={onClose} close highlight="nav-mobile" />
      </motion.aside>
    </div>
  );
}

export function AdminSidebar({ open = false, onClose, collapsed }) {
  return (
    <>
      <aside className="adm-side fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-(--a-line) bg-(--a-sidebar) lg:flex">
        <SidebarContent collapsed={collapsed} highlight="nav-desktop" />
      </aside>
      <AnimatePresence>{open && <MobileDrawer key="drawer" onClose={onClose} />}</AnimatePresence>
    </>
  );
}
