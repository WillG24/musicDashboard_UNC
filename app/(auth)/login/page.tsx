"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Music2, Lock, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!password) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        const data = await res.json();
        setErrorMsg(data.error ?? "Invalid password");
        setStatus("error");
        setPassword("");
      }
    } catch {
      setErrorMsg("Connection error");
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Glow effect */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Login card */}
      <div className="relative w-full max-w-sm">
        <div className="bg-surface border border-border rounded-2xl p-8 flex flex-col gap-6">

          {/* Logo */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Music2 size={20} className="text-accent" />
              <span className="font-display text-xl font-bold text-accent tracking-[4px]">
                UNC
              </span>
            </div>
            <p className="text-[10px] text-text-muted font-mono tracking-[2px]">
              UNA NECESIDAD CUH
            </p>
            <p className="text-xs text-text-muted font-mono mt-1">
              Enter password to access dashboard
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-border" />

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[9px] text-text-muted font-mono tracking-[2px]">
                PASSWORD
              </label>
              <div className="relative">
                <Lock size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className={cn(
                    "w-full bg-surface-elevated border rounded-lg px-8 py-2.5 text-sm font-mono text-text-primary placeholder:text-text-muted outline-none transition-all",
                    status === "error"
                      ? "border-danger/50 focus:border-danger"
                      : "border-border focus:border-accent"
                  )}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                >
                  {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>

              {status === "error" && (
                <p className="text-[10px] text-danger font-mono animate-fade-in">
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "loading" || !password}
              className={cn(
                "w-full py-2.5 rounded-lg text-[11px] font-mono tracking-[2px] font-medium transition-all duration-150",
                status === "loading" || !password
                  ? "bg-accent/30 text-accent/50 cursor-not-allowed"
                  : "bg-accent text-white hover:bg-accent/90 active:scale-[0.98]"
              )}
            >
              {status === "loading" ? "AUTHENTICATING..." : "ENTER"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-[8px] text-text-muted font-mono text-center">
            Self-hosted · Local network only
          </p>
        </div>
      </div>
    </div>
  );
}
