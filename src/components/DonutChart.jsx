
// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// const data = [
//   { name: "Housing", value: 4200 },
//   { name: "Food", value: 800 },
//   { name: "Utilities", value: 600 },
//   { name: "Insurance", value: 300 },
// ];

// const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

// const DonutChart = () => {
//   return (
//     <div className="chart-card">
//       <ResponsiveContainer width="100%" height={250}>
//         <PieChart>
//           <Pie
//             data={data}
//             innerRadius={60}
//             outerRadius={90}
//             dataKey="value"
//           >
//             {data.map((entry, index) => (
//               <Cell key={index} fill={COLORS[index]} />
//             ))}
//           </Pie>
//           <Tooltip />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default DonutChart;









// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// const data = [
//   { name: "Housing", value: 4200 },
//   { name: "Food", value: 800 },
//   { name: "Utilities", value: 600 },
//   { name: "Insurance", value: 300 },
// ];

// const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

// // total for percentage calculation
// const total = data.reduce((acc, item) => acc + item.value, 0);

// const DonutChart = () => {
//   return (
//     <div>
//       {/* CHART */}
//       <ResponsiveContainer width="100%" height={220}>
//         <PieChart>
//           <Pie
//             data={data}
//             innerRadius={60}
//             outerRadius={90}
//             dataKey="value"
//           >
//             {data.map((entry, index) => (
//               <Cell key={index} fill={COLORS[index]} />
//             ))}
//           </Pie>
//           <Tooltip />
//         </PieChart>
//       </ResponsiveContainer>

//       {/* LEGEND SECTION */}
//       <div style={{ marginTop: "20px" }}>
//         {data.map((item, index) => {
//           const percent = ((item.value / total) * 100).toFixed(1);

//           return (
//             <div
//               key={index}
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 padding: "8px 0",
//                 borderBottom: "1px solid #eee",
//                 fontSize: "14px",
//               }}
//             >
//               {/* LEFT SIDE */}
//               <div style={{ display: "flex", gap: "8px" }}>
//                 <span
//                   style={{
//                     width: "10px",
//                     height: "10px",
//                     background: COLORS[index],
//                     borderRadius: "50%",
//                     marginTop: "5px",
//                   }}
//                 />
//                 <span>{item.name}</span>
//               </div>

//               {/* RIGHT SIDE */}
//               <div style={{ textAlign: "right" }}>
//                 <div>${item.value}</div>
//                 <div style={{ fontSize: "12px", color: "gray" }}>
//                   {percent}%
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default DonutChart;











import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Housing", value: 4200 },
  { name: "Food", value: 800 },
  { name: "Utilities", value: 600 },
  { name: "Insurance", value: 300 },
];

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

const total = data.reduce((acc, item) => acc + item.value, 0);

const DonutChart = () => {
  return (
    <div>
      {/* CHART */}
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={90}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* LEGEND */}
      <div style={{ marginTop: "20px" }}>
        {data.map((item, index) => {
          const percent = ((item.value / total) * 100).toFixed(1);

          return (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px solid #eee",
                fontSize: "14px",
                alignItems: "center",
              }}
            >
              {/* LEFT SIDE */}
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    background: COLORS[index],
                    borderRadius: "50%",
                  }}
                />
                <span>{item.name}</span>
              </div>

              {/* RIGHT SIDE (SINGLE LINE) */}
              <div style={{ display: "flex", gap: "15px" }}>
                <span>${item.value}</span>
                <span style={{ color: "gray" }}>{percent}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DonutChart;