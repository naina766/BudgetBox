import React from "react";

export default function Header() {
  return (
    <header className="container flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-semibold">BudgetBox</h1>
        <p className="text-sm text-slate-500">Offline-first personal budgeting</p>
      </div>
      <div className="text-right">
        <div className="text-xs text-slate-500">Demo account</div>
        <div className="font-medium">hire-me@anshumat.org</div>
      </div>
    </header>
  );
}
