import React, { useState, createContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import EquipmentForm from "./pages/EquipmentForm";
import RequestForm from "./pages/RequestForm";
import BorrowList from "./pages/BorrowList";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBorrowed from "./pages/MyBorrowed";
import "./styles/index.css";

export const AuthContext = createContext();

function App() {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{user, setUser}}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/add-equipment" element={<ProtectedRoute adminOnly><EquipmentForm /></ProtectedRoute>} />
          <Route path="/request/:id" element={<ProtectedRoute><RequestForm /></ProtectedRoute>} />
          <Route path="/borrow-list" element={<ProtectedRoute adminOnly><BorrowList /></ProtectedRoute>} />
          <Route path="/my-borrowed" element={<ProtectedRoute><MyBorrowed /></ProtectedRoute>} />  {/* Student/Staff */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
