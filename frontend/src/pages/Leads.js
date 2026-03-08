import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Leads() {

const [leads,setLeads] = useState([]);

const [search,setSearch] = useState("");
const [statusFilter,setStatusFilter] = useState("");

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [phone,setPhone] = useState("");
const [source,setSource] = useState("");

const [editingId,setEditingId] = useState(null);

const token = localStorage.getItem("token");


const fetchLeads = async () => {

const res = await axios.get(
`http://localhost:5001/api/leads?search=${search}&status=${statusFilter}`,
{
headers:{Authorization:`Bearer ${token}`}
}
);

setLeads(res.data);

};


useEffect(()=>{
fetchLeads();
},[]);



const handleSaveLead = async () => {

if(!name || !email){
alert("Name and Email required");
return;
}

try{

if(editingId){

await axios.put(
`http://localhost:5001/api/leads/${editingId}`,
{ name,email,phone,source },
{ headers:{Authorization:`Bearer ${token}`} }
);

}else{

await axios.post(
"http://localhost:5001/api/leads",
{
name,
email,
phone,
source,
status:"New"
},
{ headers:{Authorization:`Bearer ${token}`} }
);

}

setEditingId(null);
setName("");
setEmail("");
setPhone("");
setSource("");

fetchLeads();

}catch(error){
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

if(!window.confirm("Delete this lead?")) return;

await axios.delete(
`http://localhost:5001/api/leads/${id}`,
{ headers:{Authorization:`Bearer ${token}`} }
);

fetchLeads();

};



const handleAddNote = async (id) => {

const text = prompt("Enter note");

if(!text) return;

await axios.post(
`http://localhost:5001/api/leads/${id}/notes`,
{ text },
{ headers:{Authorization:`Bearer ${token}`} }
);

fetchLeads();

};



const handleStatusChange = async (id,status) => {

await axios.put(
`http://localhost:5001/api/leads/${id}/status`,
{ status },
{ headers:{Authorization:`Bearer ${token}`} }
);

fetchLeads();

};



const resetFilters = () => {

setSearch("");
setStatusFilter("");

setTimeout(()=>{
fetchLeads();
},100);

};



return (

<Layout>

<h2 className="text-3xl font-bold mb-6">
Leads Management
</h2>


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
className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
>
{editingId ? "Update Lead" : "Add Lead"}
</button>

</div>

</div>



{/* SEARCH + FILTER */}

<div className="flex flex-wrap gap-3 mb-6">

<input
className="border p-2 rounded"
placeholder="Search leads"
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
<th className="p-3 text-left">Actions</th>

</tr>

</thead>

<tbody>

{leads.map((lead)=>(

<tr key={lead._id} className="border-t hover:bg-gray-50">

<td className="p-3">{lead.name}</td>
<td className="p-3">{lead.email}</td>
<td className="p-3">{lead.phone}</td>

<td className="p-3">

<select
value={lead.status}
className="border p-1 rounded"
onChange={(e)=>handleStatusChange(lead._id,e.target.value)}
>

<option>New</option>
<option>Contacted</option>
<option>Converted</option>
<option>Rejected</option>
<option>Not Interested</option>

</select>

</td>

<td className="p-3">

{lead.source}

{lead.notes && lead.notes.length > 0 && (

<div className="text-xs mt-2 text-gray-600">

<b>Notes:</b>

{lead.notes.map(note=>(
<div key={note._id}>
• {note.text}
</div>
))}

</div>

)}

</td>


<td className="p-3 flex gap-2">

<button
onClick={()=>handleEditLead(lead)}
className="bg-yellow-400 px-3 py-1 rounded"
>
Edit
</button>

<button
onClick={()=>handleDeleteLead(lead._id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Delete
</button>

<button
onClick={()=>handleAddNote(lead._id)}
className="bg-green-500 text-white px-3 py-1 rounded"
>
Note
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</Layout>

);

}

export default Leads;