"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Loader2, LockKeyhole, Mail } from "lucide-react";

import { PasswordToggle } from "./admin-login-form";
import { Field, Notice } from "./ui/primitives";

const buttonClass = "adm-btn adm-btn-primary !min-h-12 w-full";

function BackToLogin() {
  return (
    <Link href="/admin/login" className="mx-auto mt-6 flex w-fit items-center gap-2 rounded text-sm font-semibold text-(--a-primary) underline-offset-4 hover:underline">
      <ArrowLeft className="h-4 w-4" />
      Back to login
    </Link>
  );
}

/* ---------------- FORGOT PASSWORD ---------------- */
export function AdminForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch("/api/admin/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Something went wrong. Please try again.");
        return;
      }
      setSuccess(data.message);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field label="Email" htmlFor="email" icon={Mail}>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter admin email" disabled={loading} className="adm-input has-icon" />
        </Field>

        {error && <Notice type="error">{error}</Notice>}
        {success && <Notice type="success">{success}</Notice>}

        <button type="submit" disabled={loading} className={buttonClass}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>
      <BackToLogin />
    </>
  );
}

/* ---------------- RESET PASSWORD ---------------- */
export function AdminResetPasswordForm({ token }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(token ? "" : "This reset link is invalid or has expired. Please request a new one.");
  const [done, setDone] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 8 || password.length > 72) {
      setError("Password must be 8 to 72 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Something went wrong. Please try again.");
        return;
      }
      setDone(data.message);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="space-y-5">
        <Notice type="success">{done}</Notice>
        <Link href="/admin/login" className={buttonClass}>Go to login</Link>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {[
          { id: "password", label: "New password", value: password, set: setPassword },
          { id: "confirm", label: "Confirm new password", value: confirm, set: setConfirm },
        ].map((f) => (
          <Field key={f.id} label={f.label} htmlFor={f.id} icon={LockKeyhole}>
            <input
              id={f.id}
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              disabled={loading || !token}
              className="adm-input has-icon !pr-12"
            />
            {f.id === "password" && <PasswordToggle shown={show} onClick={() => setShow((s) => !s)} />}
          </Field>
        ))}
        <p className="-mt-2 text-[12.5px] text-(--a-muted)">At least 8 characters.</p>

        {error && <Notice type="error">{error}</Notice>}

        <button type="submit" disabled={loading || !token} className={buttonClass}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Saving..." : "Reset password"}
        </button>
      </form>
      <BackToLogin />
    </>
  );
}
