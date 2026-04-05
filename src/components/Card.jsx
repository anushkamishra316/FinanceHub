// import React from "react";

// const Card = ({ title, amount }) => {
//   return (
//     <div className="card">
//       <h4>{title}</h4>
//       <h2>{amount}</h2>
//     </div>
//   );
// };

// export default Card;




// import React from "react";

// export default function Cards() {
//   return (
//     <div className="cards">

//       <div className="card">
//         <h3>Total Balance</h3>
//         <p>$12,920.12</p>
//       </div>

//       <div className="card">
//         <h3>Total Income</h3>
//         <p>$18,250.00</p>
//       </div>

//       <div className="card">
//         <h3>Total Expenses</h3>
//         <p>$5,329.88</p>
//       </div>

//     </div>
//   );
// }






// import React from "react";

// export default function Cards() {
//   const data = [
//     {
//       title: "Total Balance",
//       amount: "$12,920.12",
//       color: "#eef2ff",
//     },
//     {
//       title: "Total Income",
//       amount: "$18,250.00",
//       color: "#e6f9f0",
//     },
//     {
//       title: "Total Expenses",
//       amount: "$5,329.88",
//       color: "#ffecec",
//     },
//   ];

//   return (
//     <div className="cards">
//       {data.map((item, index) => (
//         <div
//           key={index}
//           className="card"
//           style={{ background: item.color }}
//         >
//           <h3>{item.title}</h3>
//           <p>{item.amount}</p>
//         </div>
//       ))}
//     </div>
//   );
// }






import React from "react";

export default function Card({ title, amount, color, icon }) {
  return (
    <div className="card" style={{ background: color }}>
      <div className="card-top">
        <h3>{title}</h3>
        {icon}
      </div>
      <p>{amount}</p>
    </div>
  );
}