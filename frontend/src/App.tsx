import React from "react";
import { useBudgetStore } from "./store/budgetStore";
import Home from "./pages/Home";
import Login from "./pages/Login";
import OfflineIndicator from "./components/OfflineIndicator";

const App: React.FC = () => {
  const userEmail = useBudgetStore((state) => state.userEmail);

  return (
    <div>
      <OfflineIndicator />
      {!userEmail ? <Login /> : <Home />}
    </div>
  );
};

export default App;
