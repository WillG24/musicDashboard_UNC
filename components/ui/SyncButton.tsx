"use client";

import { useState } from "react";
import { RefreshCw, Check, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface SyncButtonProps {
  onSyncComplete?: () => void;
}

export function SyncButton({ onSyncComplete }: SyncButtonProps) {
  const [status, setStatus] = useState<"idle" | "syncing" | "done" | "error">("idle");
  const [result, setResult] = useState<{ inserted: number } | null>(null);

  async function handleSync() {
    setStatus("syncing");
    setResult(null);
    try {
      const res = await fetch("/api/sync", { method: "POST" });
      if (!res.ok) throw new Error("Sync failed");
      const data = await res.json();
      setResult({ inserted: data.inserted });
      setStatus("done");
      onSyncComplete?.();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  return (
    <button
      onClick={handleSync}
      disabled={status === "syncing"}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wide border transition-all duration-200",
        status === "idle" && "border-border text-text-muted hover:border-accent hover:text-accent bg-surface",
        status === "syncing" && "border-accent/50 text-accent bg-accent/5 cursor-not-allowed",
        status === "done" && "border-success/50 text-success bg-success/5",
        status === "error" && "border-danger/50 text-danger bg-danger/5"
      )}
    >
      {status === "syncing" ? (
        <RefreshCw size={11} className="animate-spin" />
      ) : status === "done" ? (
        <Check size={11} />
      ) : status === "error" ? (
        <AlertCircle size={11} />
      ) : (
        <RefreshCw size={11} />
      )}

      {status === "idle" && "SYNC"}
      {status === "syncing" && "SYNCING..."}
      {status === "done" && `+${result?.inserted ?? 0} TRACKS`}
      {status === "error" && "ERROR"}
    </button>
  );
}
