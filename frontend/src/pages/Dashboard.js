import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [source, setSource] = useState("");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch analytics
  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5001/api/leads/analytics",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setAnalytics(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch leads
  const fetchLeads = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5001/api/leads?search=${search}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setLeads(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Load data on page load
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetchLeads();
    fetchAnalytics();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Update lead status
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5001/api/leads/${id}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      fetchLeads();
      fetchAnalytics();

    } catch (error) {
      alert("Error updating status");
    }
  };
  const handleCreateLead = async () => {

  try {

    await axios.post(
      "http://localhost:5001/api/leads",
      {
        name,
        email,
        phone,
        source,
        status: "New"
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setName("");
    setEmail("");
    setPhone("");
    setSource("");

    fetchLeads();
    fetchAnalytics();

  } catch (error) {
    alert("Error creating lead");
  }

};
  return (
    <div style={{ padding: "40px", fontFamily: "Arial", background: "#f4f6f9", minHeight: "100vh" }}>

      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Dashboard</h2>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 15px",
            backgroundColor: "#ff4d4f",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* ANALYTICS */}
      <h3 style={{ marginTop: "30px" }}>Analytics</h3>
      <div style={{ width: "600px", marginBottom: "30px" }}>
         <Bar data={chartData} />
      </div>

      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>

        <div style={cardStyle}>
          <h4>Total Leads</h4>
          <p>{analytics.totalLeads || 0}</p>
        </div>

        <div style={cardStyle}>
          <h4>New</h4>
          <p>{analytics.newLeads || 0}</p>
        </div>

        <div style={cardStyle}>
          <h4>Contacted</h4>
          <p>{analytics.contacted || 0}</p>
        </div>

        <div style={cardStyle}>
          <h4>Converted</h4>
          <p>{analytics.converted || 0}</p>
        </div>

        <div style={cardStyle}>
          <h4>Rejected</h4>
          <p>{analytics.rejected || 0}</p>
        </div>

      </div>
      <h3>Add New Lead</h3>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />

        <button onClick={handleCreateLead}>
          Add Lead
        </button>

      </div>     
      {/* SEARCH */}
      <h3>Leads List</h3>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={fetchLeads}
          style={{
            padding: "8px 15px",
            backgroundColor: "#1677ff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Search
        </button>
      </div>

      {/* TABLE */}
      <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>

        {leads.length === 0 ? (
          <p>No leads found.</p>
        ) : (

          <table style={{ width: "100%", borderCollapse: "collapse" }}>

            <thead>
              <tr style={{ background: "#f0f2f5" }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Source</th>
              </tr>
            </thead>

            <tbody>

              {leads.map((lead) => (
                <tr key={lead._id}>

                  <td style={tdStyle}>{lead.name}</td>
                  <td style={tdStyle}>{lead.email}</td>
                  <td style={tdStyle}>{lead.phone}</td>

                  <td style={tdStyle}>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusChange(lead._id, e.target.value)
                      }
                    >
                      <option>New</option>
                      <option>Contacted</option>
                      <option>Converted</option>
                      <option>Rejected</option>
                      <option>Not Interested</option>
                    </select>
                  </td>

                  <td style={tdStyle}>{lead.source}</td>

                </tr>
              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  minWidth: "120px"
};

const thStyle = {
  padding: "10px",
  textAlign: "left",
  borderBottom: "1px solid #ddd"
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #eee"
};

export default Dashboard;