import React, { useState } from "react";
import { useBudgetStore } from "../store/budgetStore";

const DEMO_USER = {
  email: "hire-me@anshumat.org",
  password: "HireMe@2025!",
};

const Login: React.FC = () => {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");
  const setUserEmail = useBudgetStore((s) => s.setUserEmail);

  const handleLogin = () => {
    if (emailInput === DEMO_USER.email && passwordInput === DEMO_USER.password) {
      setUserEmail(emailInput);
    } else {
      setError("Invalid credentials for demo user");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">BudgetBox Login</h1>
        <input
          type="email"
          placeholder="Email"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-4"
        />
        <input
          type="password"
          placeholder="Password"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-4"
        />
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
