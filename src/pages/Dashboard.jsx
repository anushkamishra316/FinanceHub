



import React from "react";
import { FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import Chart from "../components/Chart";
import DonutChart from "../components/DonutChart";


const Dashboard = () => {
  return (
    <div className="container">
      
      
      <Sidebar />

   
      <div className="main">
        
       
        {/* <Header /> */}


     <Header 
  title="Dashboard" 
  subtitle="Track your financial activity" 
  
/>
        
        <div className="cards">
          <Card
            title="Total Balance"
            amount="$12,920.12"
            color="#eef2ff"
            icon={<FaWallet color="#4f46e5" />}
          />

          <Card
            title="Total Income"
            amount="$18,250.00"
            color="#e6f9f0"
            icon={<FaArrowUp color="#16a34a" />}
          />

          <Card
            title="Total Expenses"
            amount="$5,329.88"
            color="#ffecec"
            icon={<FaArrowDown color="#dc2626" />}
          />
        </div>

        
        <div className="chart-section">

        
          <div className="chart-main">
            <h3 style={{ marginBottom: "15px" }}>Overview</h3>
            <Chart />
          </div>

          
          <div className="chart-side">
            <h3 style={{ marginBottom: "15px" }}>Spending Breakdown</h3>
            <DonutChart />
          </div>


        </div>

      </div>
    </div>
  );
};

export default Dashboard;