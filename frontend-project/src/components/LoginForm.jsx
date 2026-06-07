import { useState } from "react";
import axios from "axios";

// Gushyiraho configuration ya axios ku buryo ihorana session cookies
axios.defaults.withCredentials = true;

function LoginForm({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ Username: "", Password: "", confirmPassword: "", Role: "Agent" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister && form.Password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const endpoint = isRegister ? "register" : "login";
      const payload = isRegister 
        ? { Username: form.Username, Password: form.Password, Role: form.Role }
        : { Username: form.Username, Password: form.Password };

      const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, payload);

      if (!isRegister) {
        onAuthSuccess(res.data.user);
      } else {
        alert("Account registered successfully! Please log in.");
        setIsRegister(false);
        setForm({ Username: "", Password: "", confirmPassword: "", Role: "Agent" });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Local core server down.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-4">
      <div className="bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">SWiftWheels Enterprises ltd</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Vehicle Rental and Reservation SUbSystem Login</p>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Username</label>
            <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Enter username" required value={form.Username} onChange={e => setForm({...form, Username: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Password</label>
            <input type="password" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 text-sm" placeholder="••••••••" required value={form.Password} onChange={e => setForm({...form, Password: e.target.value})} />
          </div>
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Confirm Password</label>
                <input type="password" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 text-sm" placeholder="••••••••" required value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">System Role</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 text-sm bg-white" value={form.Role} onChange={e => setForm({...form, Role: e.target.value})}>
                  <option value="Agent">Agent</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            </>
          )}
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>
        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <button className="text-xs text-blue-600 font-bold hover:underline" onClick={() => { setIsRegister(!isRegister); setError(""); }}>
            {isRegister ? "Already Have Account?" : "Create New Account"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;