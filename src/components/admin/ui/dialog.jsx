"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { wowFontVars } from "../../../features/home/home-shell";

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]';
const ease = [0.22, 1, 0.36, 1];

/* Open dialogs, newest last: only the top one reacts to the keyboard. */
const stack = [];

/* Focus moves in on open, stays in while open, and returns on close. */
export function useDialogFocus(panel, onClose) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const token = {};
    const previous = document.activeElement;
    stack.push(token);
    document.body.style.overflow = "hidden";
    panel.current?.focus({ preventScroll: true });

    function onKeyDown(event) {
      if (stack[stack.length - 1] !== token || !panel.current) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close.current();
      }
      if (event.key !== "Tab") return;
      const items = [...panel.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panel.current.contains(active);
      if (event.shiftKey && (active === first || active === panel.current || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      stack.splice(stack.indexOf(token), 1);
      if (!stack.length) document.body.style.overflow = "";
      previous?.focus?.({ preventScroll: true });
    };
  }, [panel]);
}

/* Render inside <AnimatePresence>. `footer` stays visible while the body scrolls.
   With onSubmit, the body and footer become one form. */
export function Dialog({ title, eyebrow, subtitle, icon, onClose, busy = false, drawer = false, size = "max-w-xl", closeLabel = "Close", role = "dialog", onSubmit, footer, children }) {
  const panel = useRef(null);
  const titleId = useId();
  useDialogFocus(panel, onClose);
  const Body = onSubmit ? "form" : "div";
  const hidden = drawer ? { x: "100%" } : { opacity: 0, scale: 0.96, y: 14 };

  return createPortal(
    <div className={`adm ${wowFontVars} fixed inset-0 z-[100] flex ${drawer ? "justify-end" : "items-end justify-center p-3 sm:items-center sm:p-6"}`}>
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-[#020617]/55 backdrop-blur-sm"
      />
      <motion.div
        ref={panel}
        tabIndex={-1}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        initial={hidden}
        animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
        exit={hidden}
        transition={{ duration: 0.28, ease }}
        className={`adm-card relative flex w-full flex-col overflow-hidden !outline-none ${drawer ? "h-full max-w-[560px] !rounded-none sm:!rounded-l-[28px]" : `max-h-full !rounded-[26px] ${size}`}`}
      >
        <div className="flex items-start gap-4 border-b border-(--a-line) bg-(--a-surface) px-5 py-4 sm:px-7 sm:py-5">
          {icon}
          <div className="min-w-0 flex-1">
            {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--a-primary)">{eyebrow}</p>}
            <h2 id={titleId} className="text-xl font-semibold tracking-[-0.01em] [overflow-wrap:anywhere]">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-(--a-muted)">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} disabled={busy} aria-label={closeLabel} className="adm-icon-btn adm-close">
            <X size={18} />
          </button>
        </div>
        <Body {...(onSubmit && { onSubmit })} className="flex min-h-0 flex-1 flex-col">
          <div className="adm-scroll min-h-0 flex-1 px-5 py-5 sm:px-7 sm:py-6">{children}</div>
          {footer && (
            <div className="flex flex-wrap justify-end gap-3 border-t border-(--a-line) bg-(--a-surface) px-5 py-4 max-sm:*:flex-1 sm:px-7">{footer}</div>
          )}
        </Body>
      </motion.div>
    </div>,
    document.body
  );
}

/* Styled stand-in for window.confirm: `await confirm(message)` gives true or false. */
export function useConfirm() {
  const [request, setRequest] = useState(null);

  const confirm = useCallback((message) => new Promise((resolve) => setRequest({ message, resolve })), []);

  function answer(value) {
    request?.resolve(value);
    setRequest(null);
  }

  const dialog = (
    <AnimatePresence>
      {request && (
        <Dialog
          key="confirm"
          role="alertdialog"
          size="max-w-md"
          title="Delete"
          onClose={() => answer(false)}
          icon={
            <span aria-hidden="true" className="adm-tile h-11 w-11 rounded-2xl" style={{ "--from": "#be123c", "--to": "#dc2626" }}>
              <Trash2 size={19} />
            </span>
          }
          footer={
            <>
              <button type="button" onClick={() => answer(false)} className="adm-btn adm-btn-ghost">Cancel</button>
              <button type="button" onClick={() => answer(true)} className="adm-btn adm-btn-danger">Delete</button>
            </>
          }
        >
          <p className="text-[15px] leading-relaxed [overflow-wrap:anywhere]">{request.message}</p>
        </Dialog>
      )}
    </AnimatePresence>
  );

  return { confirm, dialog };
}
