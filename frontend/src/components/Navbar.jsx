import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/">Dashboard</Link>
      {user?.role==="admin" && <Link to="/add-equipment">Add Equipment</Link>}
      {user?.role==="admin" && <Link to="/borrow-list">Borrow Requests</Link>}
      {user && user.role !== "admin" && (<Link to="/my-borrowed">My Borrowed Items</Link>)}
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/signup">Signup</Link>}
      {user && <button onClick={logout}>Logout</button>}
      

    </nav>
  );
}

export default Navbar;
