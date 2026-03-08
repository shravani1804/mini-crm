import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
PointElement,
LineElement,
ArcElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Bar, Pie, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
PointElement,
LineElement,
ArcElement,
Title,
Tooltip,
Legend
);

function Analytics(){

const [analytics,setAnalytics] = useState({});
const [mode,setMode] = useState("all");
const [chartType,setChartType] = useState("bar");

const token = localStorage.getItem("token");

const fetchAnalytics = async ()=>{

const res = await axios.get(
"http://localhost:5001/api/leads/analytics",
{
headers:{Authorization:`Bearer ${token}`}
}
);

setAnalytics(res.data);

};

useEffect(()=>{
fetchAnalytics();
},[]);


const chartData = {

labels:["New","Contacted","Converted","Rejected","Not Interested"],

datasets:[
{
label:"Lead Status",
data:[
analytics.newLeads||0,
analytics.contacted||0,
analytics.converted||0,
analytics.rejected||0,
analytics.notInterested||0
],
backgroundColor:[
"#3b82f6",
"#facc15",
"#22c55e",
"#ef4444",
"#8b5cf6"
]
}
]

};



const renderSingleChart = () => {

if(chartType==="bar") return <Bar data={chartData}/>;
if(chartType==="pie") return <Pie data={chartData}/>;
if(chartType==="doughnut") return <Doughnut data={chartData}/>;
if(chartType==="line") return <Line data={chartData}/>;

};



return(

<Layout>

<h2 className="text-3xl font-bold mb-6">
Analytics
</h2>


{/* Chart Mode Controls */}

<div className="flex gap-4 mb-8">

<select
value={mode}
onChange={(e)=>setMode(e.target.value)}
className="border p-2 rounded"
>

<option value="single">1 Chart</option>
<option value="three">3 Charts</option>
<option value="all">All Charts</option>

</select>


{mode==="single" && (

<select
value={chartType}
onChange={(e)=>setChartType(e.target.value)}
className="border p-2 rounded"
>

<option value="bar">Bar Chart</option>
<option value="pie">Pie Chart</option>
<option value="doughnut">Doughnut Chart</option>
<option value="line">Line Chart</option>

</select>

)}

</div>



{/* SINGLE CHART MODE */}

{mode==="single" && (

<div className="bg-white p-6 rounded-xl shadow">
{renderSingleChart()}
</div>

)}



{/* 3 CHART MODE */}

{mode==="three" && (

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<div className="bg-white p-6 rounded-xl shadow">
<Bar data={chartData}/>
</div>

<div className="bg-white p-6 rounded-xl shadow">
<Pie data={chartData}/>
</div>

<div className="bg-white p-6 rounded-xl shadow">
<Line data={chartData}/>
</div>

</div>

)}



{/* ALL CHARTS MODE */}

{mode==="all" && (

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<div className="bg-white p-6 rounded-xl shadow">
<Bar data={chartData}/>
</div>

<div className="bg-white p-6 rounded-xl shadow">
<Pie data={chartData}/>
</div>

<div className="bg-white p-6 rounded-xl shadow">
<Doughnut data={chartData}/>
</div>

<div className="bg-white p-6 rounded-xl shadow">
<Line data={chartData}/>
</div>

</div>

)}

</Layout>

);

}

export default Analytics;