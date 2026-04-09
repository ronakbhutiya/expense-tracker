import React, { useEffect, useState } from "react";
import "../Style/ExpenseList.css";
import { API_URL } from "../ApiServices/ApiServices";
import ConfirmationModal from "./ConfirmationModal";
import EditModal from "./EditModal";
import Slide from "./Slide";
import { MdOutlineCurrencyRupee } from "react-icons/md";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const ExpenseList = () => {
  const [totalExpense, setTotalExpense] = useState(0);
  const [data, setData] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [id, setId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // api calling
  const apiData = async () => {
    const result = await fetch(API_URL);
    const response = await result.json();
    setData(response);
    // ------------total sum-------------
    const total = response.reduce((sum, item) => sum + Number(item.amount), 0);
    setTotalExpense(total);
  };
  useEffect(() => {
    apiData();
  }, []);
  //handle Delete
  const handleDelete = async () => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      setOpenModal(false);
      apiData();
      toast.error("Delete Expense !");
    } catch (error) {
      console.log("error ", error);
    }
  };
  // open Modal
  const openModalHandle = (value) => {
    setId(value);
    setOpenModal(true);
  };
  //close modal
  const onClose = () => {
    setOpenModal(false);
  };
  //edit modal close
  const editClose = () => {
    setOpenEditModal(false);
  };

  const EditModalOpen = async (value) => {
    try {
      const res = await fetch(`${API_URL}/${value}`);
      const result = await res.json();
      setEditData(result);
      setOpenEditModal(true);
    } catch (error) {
      toast.error("pls check Details");
      console.log("error", error);
    }
  };

  // readmore component function
  const nav = useNavigate();
  const handleReadMore = (value) => {
    nav(`readmore/${value}`);
  };

  // search funcition

  const filterSearch = data?.filter((item) => {
    return (
      item.date.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.amount.toLowerCase().includes(search.toLowerCase()) ||
      item.catagory.toLowerCase().includes(search.toLowerCase())
    );
  });

  const pageSlide = 10;
  const pageData = Math.ceil(filterSearch?.length / pageSlide);

  const prev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };
  const next = () => {
    setCurrentPage((prev) => Math.min(prev + 1, pageData));
  };
  const page = filterSearch?.slice(
    (currentPage - 1) * pageSlide,
    currentPage * pageSlide,
  );

  return (
    <>
      <section className="expense-container">
        <div className="search-box-expenselist">
          <h3 className="expense-header">Expense List</h3>
          <div>
            <div className="search-expense">
              <select
                className="expense-select"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              >
                <option value={""}>All</option>
                <option value="Shopping">Shopping</option>
                <option value="Travelling">Travelling</option>
                <option value="Car Wash">Car Wash</option>
                <option value="Bill">Bill</option>
                <option value="Food ">Food</option>
                <option value="Other ">Other</option>
              </select>
              <input
                type="text"
                placeholder="Search Experince"
                className="search-expense-input"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div>
          <div className="expenseList-container bg-list">
            <h4>Index</h4>
            <h4>Amount</h4>
            <h4>Description</h4>
            <h4>Date</h4>
            <h4>Category</h4>
            <h4>Delete</h4>
            <h4>Edit</h4>
            <h4>ReadMore</h4>
          </div>
          <div>
            {/* -------------maping---------- */}
            {page?.length === 0 ? (
              <h1 className="no-data">No Data Found</h1>
            ) : (
              page?.map((item, i) => {
                return (
                  <ul className="expenseList-container expense-list " key={i}>
                    <li>{i + 1}</li>
                    <li style={{ display: "flex", alignItems: "center" }}>
                      <MdOutlineCurrencyRupee />

                      {item.amount}
                    </li>
                    <li>{item.description}</li>
                    <li>{item.date}</li>
                    <li>{item.catagory}</li>
                    <li>
                      <button
                        className="btn bg-btn-1"
                        onClick={() => openModalHandle(item.id)}
                      >
                        Delete
                      </button>
                    </li>
                    <li>
                      <button
                        className="btn bg-btn-2"
                        onClick={() => EditModalOpen(item.id)}
                      >
                        Edit
                      </button>
                    </li>
                    <li>
                      <button
                        className="btn bg-btn-3"
                        onClick={() => handleReadMore(item.id)}
                      >
                        ReadMore
                      </button>
                    </li>
                  </ul>
                );
              })
            )}
          </div>
        </div>
        <div className="bottom-box">
          <h4 className="total">Total Amount : {totalExpense}</h4>
          <div>
            <Slide
              prev={prev}
              next={next}
              pageData={pageData}
              currentPage={currentPage}
            />
          </div>
        </div>
      </section>
      {/*----------------- togale confirmation modal------------------- */}
      {openModal && (
        <ConfirmationModal
          confirm={handleDelete}
          onClose={onClose}
          confirmBtnText={"Delete"}
          title={"Delete Expense Data?"}
          desc={"Are you sure you want to delete this Expense Data ?"}
        />
      )}
      {openEditModal && (
        <EditModal editClose={editClose} update={apiData} editData={editData} />
      )}
    </>
  );
};

export default ExpenseList;
