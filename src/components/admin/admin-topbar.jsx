"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { ThemeToggle } from "../ui/theme-toggle";
import { handleLogout, isActive, sidebarItems } from "./admin-nav";
import { Avatar } from "./ui/primitives";

/* Pure requests: they return data instead of setting state, so effects can await them. */
async function requestNotificationCount() {
  try {
    const response = await fetch("/api/admin/dashboard", { method: "GET", cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    return Number(data.stats?.newMessages ?? 0);
  } catch (error) {
    console.error("NOTIFICATION COUNT ERROR:", error);
    return null;
  }
}

async function requestAdmin() {
  try {
    const response = await fetch("/api/admin/me", { method: "GET", cache: "no-store", credentials: "include" });
    if (!response.ok) return null;
    const data = await response.json();
    return data.success && data.user ? data.user : null;
  } catch (error) {
    console.error("ADMIN PROFILE ERROR:", error);
    return null;
  }
}

function ProfileMenu({ admin, loading }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const displayName = admin?.name?.trim() || "Admin";
  const avatarLetter = displayName.charAt(0).toUpperCase();
  const displayRole = admin?.role || "Administrator";

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={`${displayName}, ${displayRole}`}
        className="flex cursor-pointer items-center gap-3 rounded-2xl p-1 text-left transition-colors duration-200 hover:bg-(--a-surface) sm:pr-2.5"
      >
        <span className="relative">
          <Avatar className="h-10 w-10 rounded-xl text-sm">{loading ? "..." : avatarLetter}</Avatar>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-(--a-card) bg-emerald-500" />
        </span>
        <span className="hidden min-w-0 md:block">
          <span className="block max-w-40 truncate text-sm font-semibold">{loading ? "Loading..." : displayName}</span>
          <span className="block text-xs text-(--a-muted)">{displayRole}</span>
        </span>
        <ChevronDown size={16} className={`hidden text-(--a-muted) transition-transform duration-200 sm:block ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="adm-card absolute right-0 top-[calc(100%+0.6rem)] w-64 origin-top-right p-2"
          >
            <div className="flex items-center gap-3 rounded-xl bg-(--a-surface) p-3">
              <Avatar className="h-10 w-10 rounded-xl text-sm">{avatarLetter}</Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{displayName}</p>
                <p className="truncate text-xs text-(--a-muted)">{admin?.email || displayRole}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-1.5 flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-medium text-(--a-err) transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--a-err)_10%,transparent)]"
            >
              <LogOut size={17} />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Behaviour unchanged: the message count refreshes every 30 seconds. */
export function AdminTopbar({ onMenuClick, collapsed, onCollapse }) {
  const pathname = usePathname();
  const [notificationCount, setNotificationCount] = useState(0);
  const [admin, setAdmin] = useState(null);
  const [adminLoading, setAdminLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      requestNotificationCount().then((count) => {
        if (!cancelled && count !== null) setNotificationCount(count);
      });
    load();
    const interval = window.setInterval(load, 30000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    requestAdmin().then((user) => {
      if (cancelled) return;
      setAdmin(user);
      setAdminLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const current = sidebarItems.find((item) => isActive(pathname, item.href));
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <header className="adm-glass sticky top-0 z-30 border-b border-(--a-line)">
      <div className="flex h-[4.5rem] items-center justify-between gap-3 px-4 sm:px-6 xl:px-10">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button type="button" onClick={onMenuClick} aria-label="Open sidebar" className="adm-icon-btn lg:!hidden">
            <Menu size={19} />
          </button>
          <button type="button" onClick={onCollapse} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} className="adm-icon-btn max-lg:!hidden">
            <CollapseIcon size={18} />
          </button>
          <div className="min-w-0 max-[420px]:hidden">
            <div className="flex items-center gap-1 text-xs text-(--a-muted)">
              <p className="whitespace-nowrap">Admin Panel</p>
              {current && (
                <>
                  <ChevronRight size={13} aria-hidden="true" className="shrink-0" />
                  <p className="truncate font-semibold text-(--a-primary)">{current.label}</p>
                </>
              )}
            </div>
            <p className="truncate text-[15px] font-semibold">Whispers of Wisdom</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            href="/admin/contact-messages"
            aria-label={notificationCount > 0 ? `${notificationCount} new notifications` : "Notifications"}
            title="Contact Messages"
            className="adm-icon-btn !rounded-full"
          >
            <Bell size={18} />
            {notificationCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-linear-to-r from-[#2563eb] to-[#7c3aed] px-1 text-[10.5px] font-bold text-white">
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>
            )}
          </Link>
          <div className="h-8 w-px bg-(--a-line) max-sm:hidden" />
          <ProfileMenu admin={admin} loading={adminLoading} />
        </div>
      </div>
    </header>
  );
}
