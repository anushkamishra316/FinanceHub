// import React from "react";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer} from "recharts";

// const data = [
//   { name: "Jan", value: 400 },
//   { name: "Feb", value: 700 },
//   { name: "Mar", value: 500 },
//   { name: "Apr", value: 900 },
//   { name: "May", value: 650 },
//   { name: "Jun", value: 1200 },
// ];

// const Chart = () => {
//   return (
//     <div className="chart-card">
//       <h3 style={{ marginBottom: "10px" }}>Analytics Overview</h3>

//       <ResponsiveContainer width="100%" height="100%">
//         <LineChart data={data}>
//           <XAxis dataKey="name" />
//           <YAxis />
//           <Tooltip />
//           <Line
//               type="monotone"
//               dataKey="value"
//               stroke="#4f46e5"
//               strokeWidth={3}
//               dot={false}
//             />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default Chart;









import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
//   { name: "Jan", value: 400 },
//   { name: "Feb", value: 700 },
//   { name: "Mar", value: 500 },
//   { name: "Apr", value: 900 },


{ name: "Jan", income: 800, expense: 400 },
  { name: "Feb", income: 1200, expense: 700 },
  { name: "Mar", income: 900, expense: 500 },
  { name: "Apr", income: 1500, expense: 900 },
  { name: "May", income: 1300, expense: 650 },
  { name: "Jun", income: 1700, expense: 1100 },
];

export default function Chart() {
  return (
    <div style={{ width: "100%", height: 350, background: "white" }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3"  opacity={0.3}/>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#16a34a"
            strokeWidth={3}
            dot={false}
          />

           {/* EXPENSE LINE */}
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#dc2626"
            strokeWidth={3}
            dot={false}
          />


        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}