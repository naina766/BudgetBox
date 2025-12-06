export interface Budget {
  income: number;
  bills: number;
  food: number;
  transport: number;
  subscriptions: number;
  misc: number;
}

export type SyncStatus = "local-only" | "sync-pending" | "synced";
