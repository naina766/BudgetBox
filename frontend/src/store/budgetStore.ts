import { create } from "zustand";
import { persist } from "zustand/middleware";
import localforage from "localforage";
import { Budget } from "../types/budget";
import { syncBudgetToServer, fetchLatestBudget } from "../utils/api";

localforage.config({ name: "budgetbox", storeName: "budget_data" });

interface BudgetState {
  userEmail: string | null;
  budget: Budget;
  syncStatus: "Local Only" | "Sync Pending" | "Synced";
  clientId: string;
  setUserEmail: (email: string) => void;
  updateField: (field: keyof Budget, value: number) => void;
  syncToServer: () => Promise<void>;
  fetchFromServer: () => Promise<void>;
  setBudget: (b: Budget) => void;
}

const defaultBudget: Budget = {
  income: 0,
  bills: 0,
  food: 0,
  transport: 0,
  subscriptions: 0,
  misc: 0,
};

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set, get) => ({
      userEmail: null,
      budget: defaultBudget,
      syncStatus: "Local Only",
      clientId: crypto?.randomUUID?.() ?? Date.now().toString(),

      setUserEmail: (email) => set({ userEmail: email }),

      updateField: (field, value) =>
        set((state) => ({
          budget: { ...state.budget, [field]: value },
          syncStatus: "Sync Pending",
        })),

      setBudget: (b) => set({ budget: b }),

      syncToServer: async () => {
        const { userEmail, budget, clientId } = get();
        if (!userEmail) throw new Error("No user logged in");

        set({ syncStatus: "Sync Pending" });

        try {
          await syncBudgetToServer({ userEmail, clientId, budget });
          set({ syncStatus: "Synced" });
        } catch {
          set({ syncStatus: "Sync Pending" });
          throw new Error("Sync failed");
        }
      },

      fetchFromServer: async () => {
        const { userEmail } = get();
        if (!userEmail) return;

        try {
          const res = await fetchLatestBudget(userEmail);
          if (res.budget) {
            set({ budget: res.budget, syncStatus: "Synced" });
          }
        } catch {
          // Fail silently
        }
      },
    }),
    {
      name: "budgetbox-storage",
      storage: localforage,
      partialize: (state) => ({
        userEmail: state.userEmail,
        budget: state.budget,
        syncStatus: state.syncStatus,
        clientId: state.clientId,
      }),
    }
  )
);
