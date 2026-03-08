import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

import { Bar, Doughnut } from "react-chartjs-2";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
);

function Dashboard() {

const [leads, setLeads] = useState([]);
const [analytics, setAnalytics] = useState({});

const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("");

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [source, setSource] = useState("");

const [editingId, setEditingId] = useState(null);

const navigate = useNavigate();
const token = localStorage.getItem("token");



const fetchAnalytics = async () => {
try {

const res = await axios.get(
"http://localhost:5001/api/leads/analytics",
{ headers: { Authorization: `Bearer ${token}` } }
);

setAnalytics(res.data);

} catch (error) {
console.log(error);
}
};



const fetchLeads = async () => {
try {

const res = await axios.get(
`http://localhost:5001/api/leads?search=${search}&status=${statusFilter}`,
{ headers: { Authorization: `Bearer ${token}` } }
);

setLeads(res.data);

} catch (error) {
console.log(error);
}
};



useEffect(() => {

if (!token) {
navigate("/");
return;
}

fetchLeads();
fetchAnalytics();

}, [token]);



const handleStatusChange = async (id, status) => {

try {

await axios.put(
`http://localhost:5001/api/leads/${id}/status`,
{ status },
{ headers: { Authorization: `Bearer ${token}` } }
);

fetchLeads();
fetchAnalytics();

} catch (error) {
alert("Error updating status");
}

};



const handleSaveLead = async () => {

if (!name || !email) {
alert("Name and Email required");
return;
}

try {

if (editingId) {

await axios.put(
`http://localhost:5001/api/leads/${editingId}`,
{ name, email, phone, source },
{ headers: { Authorization: `Bearer ${token}` } }
);

} else {

await axios.post(
"http://localhost:5001/api/leads",
{
name,
email,
phone,
source,
status: "New"
},
{ headers: { Authorization: `Bearer ${token}` } }
);

}

setEditingId(null);
setName("");
setEmail("");
setPhone("");
setSource("");

fetchLeads();
fetchAnalytics();

} catch (error) {
alert("Error saving lead");
}

};



const handleEditLead = (lead) => {

setEditingId(lead._id);
setName(lead.name);
setEmail(lead.email);
setPhone(lead.phone);
setSource(lead.source);

};



const handleDeleteLead = async (id) => {

if (!window.confirm("Delete this lead?")) return;

try {

await axios.delete(
`http://localhost:5001/api/leads/${id}`,
{ headers: { Authorization: `Bearer ${token}` } }
);

fetchLeads();
fetchAnalytics();

} catch (error) {
alert("Error deleting lead");
}

};



const handleAddNote = async (id) => {

const text = prompt("Enter note");

if (!text) return;

try {

await axios.post(
`http://localhost:5001/api/leads/${id}/notes`,
{ text },
{ headers: { Authorization: `Bearer ${token}` } }
);

fetchLeads();

} catch (error) {
alert("Error adding note");
}

};



const resetFilters = () => {

setSearch("");
setStatusFilter("");

setTimeout(() => {
fetchLeads();
}, 100);

};



const chartData = {

labels: ["New", "Contacted", "Converted", "Rejected", "Not Interested"],

datasets: [
{
label: "Lead Status",
data: [
analytics.newLeads || 0,
analytics.contacted || 0,
analytics.converted || 0,
analytics.rejected || 0,
analytics.notInterested || 0
],
backgroundColor: [
"#3b82f6",
"#facc15",
"#22c55e",
"#ef4444",
"#8b5cf6"
]
}
]

};



return (

<Layout>

<div>

<h2 className="text-3xl font-bold mb-6">
Dashboard
</h2>



{/* STAT CARDS */}

<div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">

<div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg rounded-xl p-6">
<p className="text-sm">Total Leads</p>
<h2 className="text-3xl font-bold">{analytics.totalLeads || 0}</h2>
</div>

<div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg rounded-xl p-6">
<p className="text-sm">New Leads</p>
<h2 className="text-3xl font-bold">{analytics.newLeads || 0}</h2>
</div>

<div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg rounded-xl p-6">
<p className="text-sm">Contacted</p>
<h2 className="text-3xl font-bold">{analytics.contacted || 0}</h2>
</div>

<div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg rounded-xl p-6">
<p className="text-sm">Converted</p>
<h2 className="text-3xl font-bold">{analytics.converted || 0}</h2>
</div>

<div className="bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg rounded-xl p-6">
<p className="text-sm">Rejected</p>
<h2 className="text-3xl font-bold">{analytics.rejected || 0}</h2>
</div>

</div>



{/* CONVERSION RATE */}

<div className="bg-white p-6 rounded-xl shadow mb-8">

<h3 className="text-lg font-semibold mb-4">
Conversion Rate
</h3>

<div className="w-full bg-gray-200 rounded-full h-4">

<div
className="bg-green-500 h-4 rounded-full"
style={{ width: analytics.conversionRate || "0%" }}
></div>

</div>

<p className="mt-2 font-semibold">
{analytics.conversionRate || "0%"}
</p>

</div>



{/* CHARTS */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="text-lg font-semibold mb-4">
Lead Status (Bar)
</h3>

<Bar data={chartData} height={120} />

</div>

<div className="bg-white p-6 rounded-xl shadow">

<h3 className="text-lg font-semibold mb-4">
Lead Distribution
</h3>

<Doughnut data={chartData} height={120} />

</div>

</div>



{/* ADD / EDIT LEAD */}

<div className="bg-white p-6 rounded-xl shadow mb-8">

<h3 className="text-xl font-semibold mb-4">
{editingId ? "Edit Lead" : "Add Lead"}
</h3>

<div className="flex flex-wrap gap-3">

<input
className="border p-2 rounded"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
className="border p-2 rounded"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
className="border p-2 rounded"
placeholder="Phone"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<input
className="border p-2 rounded"
placeholder="Source"
value={source}
onChange={(e)=>setSource(e.target.value)}
/>

<button
onClick={handleSaveLead}
className="bg-blue-600 text-white px-4 rounded"
>
{editingId ? "Update Lead" : "Add Lead"}
</button>

</div>

</div>



{/* SEARCH */}

<div className="flex flex-wrap gap-3 mb-6">

<input
className="border p-2 rounded"
placeholder="Search by name or email"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<select
className="border p-2 rounded"
value={statusFilter}
onChange={(e)=>setStatusFilter(e.target.value)}
>
<option value="">All Status</option>
<option value="New">New</option>
<option value="Contacted">Contacted</option>
<option value="Converted">Converted</option>
<option value="Rejected">Rejected</option>
<option value="Not Interested">Not Interested</option>
</select>

<button
onClick={fetchLeads}
className="bg-blue-500 text-white px-4 rounded"
>
Search
</button>

<button
onClick={resetFilters}
className="bg-gray-500 text-white px-4 rounded"
>
Show All
</button>

</div>



{/* TABLE */}

<div className="bg-white rounded-xl shadow overflow-x-auto">

<table className="min-w-full">

<thead className="bg-gray-200">

<tr>

<th className="p-3 text-left">Name</th>
<th className="p-3 text-left">Email</th>
<th className="p-3 text-left">Phone</th>
<th className="p-3 text-left">Status</th>
<th className="p-3 text-left">Source</th>
<th className="p-3 text-left">Date</th>
<th className="p-3 text-left">Actions</th>

</tr>

</thead>

<tbody>

{leads.map((lead)=>(

<tr key={lead._id} className="border-t hover:bg-blue-50">

<td className="p-3">{lead.name}</td>
<td className="p-3">{lead.email}</td>
<td className="p-3">{lead.phone}</td>

<td className="p-3">

<select
value={lead.status}
onChange={(e)=>handleStatusChange(lead._id,e.target.value)}
className="border rounded p-1"
>

<option>New</option>
<option>Contacted</option>
<option>Converted</option>
<option>Rejected</option>
<option>Not Interested</option>

</select>

</td>

<td className="p-3">{lead.source}</td>

<td className="p-3">
{new Date(lead.createdAt).toLocaleDateString()}
</td>

<td className="p-3 flex gap-2">

<button
onClick={()=>handleEditLead(lead)}
className="bg-yellow-400 px-4 py-1 rounded"
>
Edit
</button>

<button
onClick={()=>handleDeleteLead(lead._id)}
className="bg-red-500 text-white px-4 py-1 rounded"
>
Delete
</button>

<button
onClick={()=>handleAddNote(lead._id)}
className="bg-green-500 text-white px-4 py-1 rounded"
>
Note
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

</Layout>

);

}

export default Dashboard;