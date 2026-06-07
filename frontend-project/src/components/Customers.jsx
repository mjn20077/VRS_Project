import { useState, useEffect } from "react";
import axios from "axios";

// Configure axios instance defaults
axios.defaults.withCredentials = true;

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ FullName: "", NationalID: "", Phone: "", Email: "", Address: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { 
    fetchUser();
    fetchCustomers(); 
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("Error fetching authentication context", err);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customers");
      setCustomers(res.data);
    } catch (err) { console.error("Error fetching customers"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/customers/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/customers", form);
      }
      setForm({ FullName: "", NationalID: "", Phone: "", Email: "", Address: "" });
      fetchCustomers();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed.");
    }
  };

  const handleEdit = (c) => {
    setEditingId(c.CustomerID);
    setForm({ FullName: c.FullName, NationalID: c.NationalID, Phone: c.Phone, Email: c.Email, Address: c.Address });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this customer profile permanently?")) {
      try {
        await axios.delete(`http://localhost:5000/api/customers/${id}`);
        fetchCustomers();
      } catch (err) { 
        alert(err.response?.data?.message || "Delete sequence blocked."); 
      }
    }
  };

  const filtered = customers.filter(c => 
    c.FullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.NationalID.includes(searchTerm)
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
          {editingId ? "✍️ Edit Customer Profile" : "👤 Customer Enrollment Form"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Full Name</label>
            <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.FullName} onChange={e => setForm({...form, FullName: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">National ID</label>
            <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.NationalID} onChange={e => setForm({...form, NationalID: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Phone Line</label>
            <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Phone} onChange={e => setForm({...form, Phone: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Email Address</label>
            <input type="email" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Email} onChange={e => setForm({...form, Email: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Residential Address</label>
            <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Address} onChange={e => setForm({...form, Address: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">
            {editingId ? "Save Changes" : "Register Customer"}
          </button>
        </form>
      </div>

      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Search customers by Name or National ID..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">Customer Name</th>
                <th className="p-3">National ID</th>
                <th className="p-3">Contacts</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(c => (
                <tr key={c.CustomerID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-semibold text-slate-700">{c.FullName}</td>
                  <td className="p-3 font-mono text-slate-600">{c.NationalID}</td>
                  <td className="p-3">{c.Phone} <br/><span className="text-[10px] text-slate-400">{c.Email} | {c.Address}</span></td>
                  <td className="p-3 text-center space-x-3">
                    <button onClick={() => handleEdit(c)} className="text-blue-600 hover:underline font-semibold">Edit</button>
                    
                    {/* Hano: Bouton ya Delete iboneka gusa niba uri Admin */}
                    {user?.Role === 'Admin' && (
                      <button onClick={() => handleDelete(c.CustomerID)} className="text-red-600 hover:underline font-semibold">Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;