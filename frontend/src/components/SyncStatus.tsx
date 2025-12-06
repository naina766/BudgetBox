import React from "react";
import { useBudgetStore } from "../store/budgetStore";

export default function SyncStatus() {
  const syncStatus = useBudgetStore((s: { syncStatus: any; }) => s.syncStatus);
  const color = syncStatus === "Synced" ? "bg-emerald-100 text-emerald-800" :
                syncStatus === "Sync Pending" ? "bg-yellow-100 text-yellow-800" :
                "bg-slate-100 text-slate-700";
  return <div className={`px-3 py-1 rounded ${color}`}>{syncStatus}</div>;
}
