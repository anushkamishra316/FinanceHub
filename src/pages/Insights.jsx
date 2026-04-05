

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";


import {
  Crown,
  TrendingDown,
  PiggyBank,
  Receipt,
  Wallet,
  Layers
} from "lucide-react";


import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const data = [
  { month: "Jan", value: 2000 },
  { month: "Feb", value: 4500 },
  { month: "Mar", value: 1800 },
  { month: "Apr", value: 5200 },
  { month: "May", value: 3000 },
  { month: "Jun", value: 6100 },
];

export default function Insights() {
  
  return (

    <div className="container">

        <Sidebar />

        <div className="insights-main">
        {/* <Header /> */}


    <div className="insights-page">

      
     <div className="insights-header">
        <h1>Insights</h1>
        <p>Smart analysis of your finances</p>
        
      </div>


      <div className="cards-grid">

  <div className="card">
    <div className="card-top">
      <Crown className="icon gold" />
      <p>Highest Spending Category</p>
    </div>
    <h3>Housing</h3>
    <span>$2,800 total spent</span>
  </div>

  <div className="card">
    <div className="card-top">
      <TrendingDown className="icon red" />
      <p>Monthly Spending Change</p>
    </div>
    <h3 className="red">-100%</h3>
    <span>$0 this month vs $1,856</span>
  </div>

  <div className="card">
    <div className="card-top">
      <PiggyBank className="icon green" />
      <p>Savings Rate</p>
    </div>
    <h3 className="green">72%</h3>
    <span>Of total income saved</span>
  </div>

  <div className="card">
    <div className="card-top">
      <Receipt className="icon blue" />
      <p>Average Expense</p>
    </div>
    <h3>$246.69</h3>
    <span>Per transaction</span>
  </div>

  <div className="card">
    <div className="card-top">
      <Wallet className="icon purple" />
      <p>Largest Expense</p>
    </div>
    <h3>$1,400</h3>
    <span>Rent Payment</span>
  </div>

  <div className="card">
    <div className="card-top">
      <Layers className="icon teal" />
      <p>Income Sources</p>
    </div>
    <h3>3 sources</h3>
    <span>Diversification</span>
  </div>

</div>

    
      <div className="chart-box">

        <h3>Monthly Comparison</h3>
        <p>Income vs Expenses</p>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            
            <defs>
              <linearGradient id="green" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={3}
              fill="url(#green)"
            />

          </AreaChart>
        </ResponsiveContainer>

      </div>

    </div>
    </div>
    </div>
  );
}



