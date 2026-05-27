import { useState, useEffect } from "react";
import axios from "axios";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ DriverID: "", FirstName: "", LastName: "", Gender: "", Telephone: "", LicenseNumber: "", Address: "", HireDate: "" });

  useEffect(() => { fetchDrivers(); }, []);

  const fetchDrivers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/drivers");
      setDrivers(res.data);
    } catch (err) { console.error("Error fetching drivers"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/drivers", form);
      setForm({ DriverID: "", FirstName: "", LastName: "", Gender: "", Telephone: "", LicenseNumber: "", Address: "", HireDate: "" });
      fetchDrivers();
    } catch (err) {
      alert("Error adding driver record.");
    }
  };

  const filteredDrivers = drivers.filter(d => 
    d.DriverID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.FirstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.LastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
       Driver Enrollment Form
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Driver ID Code</label>
            <input type="text" placeholder="DR001" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.DriverID} onChange={e => setForm({...form, DriverID: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">First Name</label>
              <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.FirstName} onChange={e => setForm({...form, FirstName: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Last Name</label>
              <input type="text" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.LastName} onChange={e => setForm({...form, LastName: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Gender Axis</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" required value={form.Gender} onChange={e => setForm({...form, Gender: e.target.value})}>
                <option value="">Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">License ID Number</label>
              <input type="text" placeholder="DL-1234" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.LicenseNumber} onChange={e => setForm({...form, LicenseNumber: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Telephone Line Contact</label>
            <input type="text" placeholder="078..." className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Telephone} onChange={e => setForm({...form, Telephone: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Residential Address</label>
            <input type="text" placeholder="Kigali, Gasabo" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Address} onChange={e => setForm({...form, Address: e.target.value})} />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Hiring Date Milestone</label>
            <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.HireDate} onChange={e => setForm({...form, HireDate: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">
            Write Entry To Database
          </button>
        </form>
      </div>

      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Search drivers by ID or Name..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">ID Code</th>
                <th className="p-3">Identity Name</th>
                <th className="p-3">License Info</th>
                <th className="p-3">Contact Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDrivers.map(d => (
                <tr key={d.DriverID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-mono font-bold text-blue-600">{d.DriverID}</td>
                  <td className="p-3 font-semibold text-slate-700">{d.FirstName} {d.LastName} <span className="text-[10px] text-slate-400 font-normal">({d.Gender})</span></td>
                  <td className="p-3 font-mono text-slate-600">{d.LicenseNumber}</td>
                  <td className="p-3">{d.Telephone} <br/><span className="text-[10px] text-slate-400">{d.Address}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Drivers;