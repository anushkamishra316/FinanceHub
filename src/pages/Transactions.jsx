

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import React, { useState } from "react";
import { FaSearch, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const Transactions = ({ role,setRole  }) => {
  const [type, setType] = useState("All Types");
  const [category, setCategory] = useState("All Categories");

  const [showModal, setShowModal] = useState(false);


  const [isEdit, setIsEdit] = useState(false);
  const [currentTxn, setCurrentTxn] = useState(null);

  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    date: "",
    type: "Expense",
    category: ""
  });


  
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Rent Payment", category: "Housing", amount: 1200, date: "1 April 2026", type: "Expense" },
    { id: 2, name: "Grocery Store", category: "Food", amount: 300, date: "28 March 2026", type: "Expense" },
    { id: 3, name: "Electric Bill", category: "Utilities", amount: 500, date: "20 March 2026", type: "Expense" },
    { id: 4, name: "Freelance Work", category: "Income", amount: 2000, date: "15 March 2026", type: "Income" },
    { id: 5, name: "Internet Bill", category: "Internet", amount: 100, date: "10 March 2026", type: "Expense" },
    { id: 6, name: "Transport", category: "Transport", amount: 150, date: "8 March 2026", type: "Expense" },
    { id: 7, name: "Gym Fee", category: "Health", amount: 80, date: "5 March 2026", type: "Expense" },
    { id: 8, name: "Movie Night", category: "Entertainment", amount: 60, date: "2 March 2026", type: "Expense" },
    { id: 9, name: "Shopping", category: "Shopping", amount: 400, date: "28 Feb 2026", type: "Expense" },
    { id: 10, name: "Salary", category: "Salary", amount: 5000, date: "25 Feb 2026", type: "Income" },
  ]);

  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  
  const handleAddClick = () => {
    setIsEdit(false);
    setFormData({
      description: "",
      amount: "",
      date: "",
      type: "Expense",
      category: ""
    });
    setShowModal(true);
  };

  


const handleEditClick = (t) => {
  console.log("EDIT CLICK WORKING", t); // 👈 MUST SEE THIS

  setIsEdit(true);
  setCurrentTxn(t);

  setFormData({
    description: t.name,
    amount: t.amount,
    date: "",
    type: t.type,
    category: t.category
  });

  setShowModal(true);
};


return (
    <>
      <div className="container">
        <Sidebar role={role} setRole={setRole} />

        <div className="main">
          {/* <Header /> */}



        <div className="transactions-page">   

          
            <div className="txn-topbar">
              <div>
                <h2>Transactions</h2>
                <p>{transactions.length} transactions done</p>
              </div>

              {role === "admin" && (
                <button
                  className="add-btn"
                  onClick={() => setShowModal(true)}
                >
                  <FaPlus /> Add Transaction
                </button>
              )}
            </div>

          
            <div className="txn-filters">
              <div className="search-box">
                <FaSearch />
                <input type="text" placeholder="Search transactions..." />
              </div>

              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option>All Types</option>
                <option>Income</option>
                <option>Expense</option>
              </select>

              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All Categories</option>
                <option>Housing</option>
                <option>Food</option>
                <option>Utilities</option>
                <option>Income</option>
                <option>Internet</option>
                <option>Transport</option>
                <option>Health</option>
                <option>Entertainment</option>
                <option>Shopping</option>
                <option>Salary</option>
              </select>
            </div>

            
            <h3 style={{ marginBottom: "10px" }}>All Transactions</h3>

            <div className="txn-list">
              {transactions.map((t) => (
                <div className="txn-row" key={t.id}>
                  <div className="txn-left">
                    <strong>{t.name}</strong>
                    <p className="txn-date">{t.date}</p>
                  </div>

                  <div className="txn-right">
                    <div className="category">{t.category}</div>
                    <div className="amount">${t.amount}</div>

                    <div className="actions">
  <span className="edit" onClick={() => handleEditClick(t)}>
    <FaEdit />
  </span>

  <FaTrash
    className="delete"
    onClick={() => handleDelete(t.id)}
  />
</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

    {showModal && (
  <div className="overlay" onClick={() => setShowModal(false)}>
    
    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

      
      <div className="modal-header">
        {/* <h2>Add Transaction</h2> */}
        <h2>{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
        <span className="close-btn" onClick={() => setShowModal(false)}>×</span>
      </div>

      
    
    
      <div className="form-group">
        <label>Description</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g. Grocery shopping"
        />
      </div>

      
      <div className="row">
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>
      </div>

     
      <div className="row">
        <div className="form-group">
          <label>Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Expense">Expense</option>
            <option value="Income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Health">Health</option>
            <option value="Entertainment">Entertainment</option>
          </select>
        </div>
      </div>



      {/* BUTTONS */}
      <div className="actions">
        <button className="cancel-btn" onClick={() => setShowModal(false)}>
          Cancel
        </button>
       

<button className="save-btn">
                {isEdit ? "Update" : "Add Transaction"}
              </button>
            </div>


    </div>
  </div>
)}
    </>
  );
};

export default Transactions;
