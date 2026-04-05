// import React from "react";

// const Header = () => {
//   return (
//     <div className="header">
//       <h2>Dashboard</h2>
//       <input type="text" placeholder="Search..." />
//     </div>
//   );
// };

// export default Header;



// import React from "react";

// const Header = ({ hideTitle }) => {
//   return (
//     <div className="header">
      

//         {!hideTitle && (
//             <div className="header-left">
//               <h1>Dashboard</h1>
//               <p>Track your financial activity</p>
//             </div>
//           )}
       
//       </div>


//   );
// };

// export default Header;






import React from "react";

const Header = ({ title, subtitle }) => {
  return (
    <div className="header">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    
  );
};

export default Header;