import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Style/EditModal.css";
import { API_URL } from "../ApiServices/ApiServices";
import { toast } from "react-toastify";
const EditModal = ({ editClose, editData, update }) => {
  const [amount, setAmount] = useState("");
  const [description, setdescription] = useState("");
  const [date, setDate] = useState("");
  const [catagory, setCatagory] = useState("");
  const handleEdit = async (e) => {
    const formData = { amount, description, date, catagory };
    e.preventDefault();
    try {
      await fetch(`${API_URL}/${editData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      // localStorage.setItem('loginData', formData)
      update();
      editClose();
      toast.info("Edit Expense !");
    } catch (error) {
      toast.error("Pls check Details");
      console.log("error", error);
    }
  };
  useEffect(() => {
    setAmount(editData.amount);
    setdescription(editData.description);
    setDate(editData.date);
    setCatagory(editData.catagory);
  }, [editData]);
  return createPortal(
    <>
      <section className="add-expense-section modal-backdrop">
        <form className="addExpense-form edit-bg" onSubmit={handleEdit}>
          <h2 className="addExpense-heading">Edit Expense </h2>
          <div className="add-input-box">
            <div className="input">
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="input">
              <input
                type="text"
                placeholder="Enter description"
                value={description}
                onChange={(e) => setdescription(e.target.value)}
              />
            </div>
            <div className="input">
              <input
                type="date"
                onChange={(e) => setDate(e.target.value)}
                value={date}
              />{" "}
            </div>
            <div>
              <p className="expense-catagory">Catagory:</p>

              <select
                name=""
                id=""
                className="add-expense-select"
                value={catagory}
                onChange={(e) => setCatagory(e.target.value)}
              >
                <option value="">Select Catagory</option>
                <option value="Shopping">Shopping</option>
                <option value="Travelling">Travelling</option>
                <option value="Car Wash">Car Wash</option>
                <option value="Bill">Bill</option>
                <option value="Food ">Food</option>
              </select>
            </div>
            <div className="edit-btn-box">
              <button
                className="edit-cancle-btn"
                type="btn"
                onClick={editClose}
              >
                Cancel
              </button>
              <button className="add-expense-btn">Update</button>
            </div>
          </div>
        </form>
      </section>
    </>,
    document.getElementById("modal"),
  );
};

export default EditModal;
