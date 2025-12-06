import React, { useState } from "react";
import { useBudgetStore } from "../store/budgetStore";

export default function SyncButton() {
  const syncToServer = useBudgetStore((s: { syncToServer: any; }) => s.syncToServer);
  const [loading, setLoading] = useState(false);
  const handle = async () => {
    setLoading(true);
    try {
      await syncToServer();
      alert("Synced successfully!");
    } catch {
      alert("Sync failed — data kept locally");
    } finally { setLoading(false); }
  };
  return <button className="btn" onClick={handle} disabled={loading}>{loading ? "Syncing..." : "Sync"}</button>;
}
