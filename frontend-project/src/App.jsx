import { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";


function App() {
  const [sessionActive, setSessionActive] = useState(false);

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 min-h-screen">
      {!sessionActive ? (
        <LoginForm onAuthSuccess={() => setSessionActive(true)} />
      ) : (
        <Dashboard onLogout={() => setSessionActive(false)} />
      )}

    </div>
  );
}

export default App;