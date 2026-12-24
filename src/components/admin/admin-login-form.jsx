"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Loader2, LockKeyhole, Mail } from "lucide-react";

import { Field, Notice } from "./ui/primitives";

export function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || data.error || "Invalid email or password.");
        return;
      }

      window.location.href = "/admin/dashboard";
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Email" htmlFor="email" icon={Mail}>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter admin email"
          autoComplete="email"
          className="adm-input has-icon"
        />
      </Field>

      <Field label="Password" htmlFor="password" icon={LockKeyhole}>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
          autoComplete="current-password"
          className="adm-input has-icon !pr-12"
        />
        <PasswordToggle shown={showPassword} onClick={() => setShowPassword((current) => !current)} />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex min-h-10 cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} className="adm-check" />
          <span className="text-(--a-muted)">Remember me</span>
        </label>
        <Link href="/admin/forgot-password" className="rounded font-semibold text-(--a-primary) underline-offset-4 hover:underline">
          Forgot password?
        </Link>
      </div>

      {error && <Notice type="error">{error}</Notice>}

      <button type="submit" disabled={loading} className="adm-btn adm-btn-primary !min-h-12 w-full">
        {loading && <Loader2 size={17} className="animate-spin" />}
        {loading ? "Signing In..." : "Login"}
      </button>
    </form>
  );
}

export function PasswordToggle({ shown, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={shown ? "Hide password" : "Show password"}
      className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-xl text-(--a-muted) transition-colors duration-200 hover:text-(--a-primary)"
    >
      {shown ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );
}
