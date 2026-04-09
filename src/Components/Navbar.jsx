import React, { useState } from "react";
import "../Style/Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import EditLogin from "./EditLogin";
import ConfirmationModal from "./ConfirmationModal";

const Navbar = () => {

  const data = JSON.parse(localStorage.getItem("loginData") || "{}");
  const userName = data?.name?.charAt(0)?.toUpperCase();

  const [openLogin, setOpenLogin] = useState(false);
  const [userData, setUserData] = useState(null);
  const [userId, setUserId] = useState(null);
  const [logout, setLogout] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = useNavigate();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const openEditLogin = (id) => {
    setUserId(id);
    setOpenLogin(true);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setLogout(true);
  };

  const removeLogout = () => {
    localStorage.removeItem("loginData");
    nav("/login");
  };

  const onClose = () => {
    setLogout(false);
  };

  return (
    <>
      <nav>
        <div className="nav-bar">

          <h1 className="logo">Expense Tracker</h1>

          {/* Hamburger */}
          <FiMenu className="menu-icon" onClick={toggleMenu} />

          {/* MENU */}
          <ul className={`nav-li ${menuOpen ? "active" : ""}`}>

            <li>
              <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/addExpense" className="nav-link" onClick={() => setMenuOpen(false)}>
                Add Expense
              </NavLink>
            </li>

            <li>
              <NavLink to="/chart" className="nav-link" onClick={() => setMenuOpen(false)}>
                Chart
              </NavLink>
            </li>

            {/* MOBILE USER */}
            <li className="mobile-user">

              <div
                className="login-profile-icon"
                onClick={() => openEditLogin(Number(data?.id))}
              >
                {userName}
              </div>

              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>

            </li>

          </ul>

          {/* DESKTOP USER */}
          <div className="logout-box desktop-user">

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>

            <div
              className="login-profile-icon"
              onClick={() => openEditLogin(Number(data?.id))}
            >
              {userName}
            </div>

          </div>

        </div>
      </nav>

      {/* LOGOUT MODAL */}
      {logout && (
        <ConfirmationModal
          onClose={onClose}
          confirm={removeLogout}
          confirmBtnText={"Logout"}
          title={"LOGOUT"}
          desc={"Are you sure you want to logout ?"}
        />
      )}

      {/* EDIT PROFILE */}
      {openLogin && (
        <EditLogin
          setOpenLogin={setOpenLogin}
          data={data}
          setUserData={setUserData}
          userId={userId}
          userData={userData}
        />
      )}
    </>
  );
};

export default Navbar;