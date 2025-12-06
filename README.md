# 📄 BudgetBox

**Assignment Name:** BudgetBox  
**Role:** Frontend / Fullstack Developer  

---

## 🎯 Goal
Build a real, working **Offline-First Personal Budgeting App**.  
The app should work completely offline, auto-save locally, and sync safely when the network returns.

---

## 📌 Features

### 1. Add / Edit Monthly Budget
- Fields:
  - **Income** – Monthly income input
  - **Monthly Bills** – Rent, EMI, utilities
  - **Food** – Groceries + dining
  - **Transport** – Fuel, cab, commute
  - **Subscriptions** – OTT, SaaS, apps
  - **Miscellaneous** – Others
- **Auto-save** field values instantly
- Works **offline** with zero connectivity

### 2. Auto-Generated Dashboard
- Analytics:
  - 🔥 **Burn Rate** (Total expenses / Income)
  - 💸 **Savings Potential** (Income – Total Spend)
  - 📅 **Month-End Prediction** (Based on current trend)
  - 🍰 **Category Pie Chart**
  - ⚠️ **Anomaly Warnings**  
    Example: "Subscriptions are 30% of your income — too high!"  

### 3. Local-First Data Behavior
- **Local DB:** IndexedDB via LocalForage + Zustand-Persist
- **Offline support:** App works with 0 internet
- **Sync Logic:**  
  - **Local Only** – Saved locally, never synced  
  - **Sync Pending** – Edits waiting for network  
  - **Synced** – Server & local aligned  

### 4. Optional AI Suggestions
- Rule-based suggestions (no GPT used)
  - Food > 40% → “Reduce food spend next month.”
  - Subscriptions > 30% → “Consider cancelling unused apps.”
  - Negative savings → “Your expenses exceed income.”

---

## ⚙️ Tech Stack

### Frontend
- React 18 + TypeScript
- Next.js 15 (App Router)
- Zustand (State Management)
- TailwindCSS (Styling)
- Recharts (Charts)
- LocalForage (Offline DB)

### Backend
- Node.js + Express
- MongoDB (via Mongoose)
- REST Endpoints:
  - `POST /api/budget/sync` – Sync local data to server
  - `GET /api/budget/latest` – Fetch latest server budget
  - `POST /login` – Demo login for hard-coded user

### Database
- **Local DB:** IndexedDB (via LocalForage)
- **Server DB:** MongoDB

---

## 📦 Project Structure

``` bash 
/frontend
/pages
- Home.tsx
- Login.tsx
/store
- budgetStore.ts
/components
- Header.tsx
- OfflineIndicator.tsx
/types
- budget.ts
/api
- api.ts
/backend
/controllers
- budgetController.js
/models
- Budget.js
/routes
- budgetRoutes.js
server.js
```

---

## 🔧 Setup Instructions

### Frontend
1. Install dependencies:
```bash
cd frontend
npm install
```

2. Create .env file:

```bash
VITE_BACKEND_PUBLIC_API_URL=http://localhost:5000/api/budget
```

3. Start development server:

```bash
npm run dev
```

 ## Backend

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create .env file:
```bash 
MONGO_URI=mongodb://127.0.0.1:27017/budgetbox
PORT=5000
```

3. Start server:
 ```bash
node server.js
```

🌐 Demo Login

```bash
Email: hire-me@anshumat.org
Password: HireMe@2025!
```
This user is hard-coded for demo purposes.

## 📷 Screenshots / Demo

<img width="1845" height="854" alt="Screenshot 2025-12-07 000810" src="https://github.com/user-attachments/assets/3a9bc6ff-82a4-4291-96ac-47247683b86e" />


## 📝 Notes

The app works offline-first; all edits are saved locally in IndexedDB.
Sync button updates server data and shows sync status.
Only one demo user is supported according to assignment requirements.
Optional AI suggestions are rule-based, not GPT-based.

## 🚀 Live Demo

https://budgetbox-lac.vercel.app/

## 💻 GitHub Repository

https://github.com/naina766/BudgetBox/
