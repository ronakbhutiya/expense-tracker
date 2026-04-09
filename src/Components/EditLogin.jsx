import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../Style/EditLogin.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const EditLogin = ({ setOpenLogin, userData, userId, setUserData }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pass, setPass] = useState(true);

  const getData = async () => {
    try {
      const response = await fetch(
        `https://69730eb6b5f46f8b5825ff7c.mockapi.io/users/${userId}`,
      );
      const result = await response.json();
      setUserData(result);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getData();
  }, [userId]);

  useEffect(() => {
    if (userData) {
      setName(userData.name || "");
      setEmail(userData.email || "");
      setPassword(userData.password || "");
    }
  }, [userData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = { name, email, password };

    try {
      const response = await fetch(
        `https://69730eb6b5f46f8b5825ff7c.mockapi.io/users/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      localStorage.setItem("loginData", JSON.stringify(result));

      toast.success("Profile updated successfully");

      setOpenLogin(false);
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const handleCancel = () => {
    setOpenLogin(false);
  };

  const handlePass = () => {
    setPass(!pass);
  };

  return createPortal(
    <div className="bg-edit">
      <div className="edit-content">
        <h1 className="edit-heading">Edit Profile</h1>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="input-box">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-box">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-box input-edit-box">
            <label>Password</label>
            <input
              type={pass ? "password" : "text"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {pass ? (
              <FaEye className="pass-icon" onClick={handlePass} />
            ) : (
              <FaEyeSlash className="pass-icon" onClick={handlePass} />
            )}
          </div>

          <div className="btn-edit">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-cancel-edit"
            >
              Cancel
            </button>

            <button type="submit" className="update-btn">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.getElementById("modal"),
  );
};

export default EditLogin;
