import { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

function App() {
  const [sessionActive, setSessionActive] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setSessionActive(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSessionActive(false);
  };

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 min-h-screen">
      {!sessionActive ? (
        <LoginForm onAuthSuccess={handleAuthSuccess} />
      ) : (
        <Dashboard currentUser={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;