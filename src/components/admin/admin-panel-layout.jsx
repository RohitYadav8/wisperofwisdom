"use client";

import { useState, useSyncExternalStore } from "react";

import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";

/* The collapsed choice is kept in this browser. */
const KEY = "wow-admin-sidebar";
const EVENT = "wow-admin-sidebar-change";

function subscribe(callback) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readCollapsed() {
  try {
    return window.localStorage.getItem(KEY) === "collapsed";
  } catch {
    return false;
  }
}

export function AdminPanelLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const collapsed = useSyncExternalStore(subscribe, readCollapsed, () => false);

  function toggleCollapsed() {
    try {
      window.localStorage.setItem(KEY, collapsed ? "open" : "collapsed");
    } catch {
      /* storage is blocked: the sidebar simply stays open */
    }
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <div className="adm-page adm-shell" data-collapsed={collapsed}>
      <div aria-hidden="true" className="adm-aurora"><i /><i /><i /></div>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} collapsed={collapsed} />
      <div className="adm-main">
        <AdminTopbar onMenuClick={() => setSidebarOpen(true)} collapsed={collapsed} onCollapse={toggleCollapsed} />
        <main className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 xl:px-10">{children}</main>
      </div>
    </div>
  );
}
