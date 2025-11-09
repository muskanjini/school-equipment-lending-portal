import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../App";

function BorrowList() {
  const [requests, setRequests] = useState([]);
  const { user } = useContext(AuthContext);

  if (!user) return <p>Loading...</p>;

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/borrow");
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching borrow requests:", err);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleUpdate = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/borrow/${id}`, { status });
      fetchRequests();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard">
   
      <h2>Borrow Requests</h2>
      <table>
        <thead>
          <tr><th>User</th><th>Equipment</th><th>Quantity</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.user}</td>
              <td>{r.equipment}</td>
              <td>{r.quantity}</td>
              <td>{r.status}</td>
              <td>
                {/* Admin actions */}
                {user.role === "admin" && r.status === "pending" && <>
                  <button onClick={() => handleUpdate(r.id, "approved")}>Approve</button>
                  <button onClick={() => handleUpdate(r.id, "rejected")}>Reject</button>
                </>}
                {user.role === "admin" && r.status === "approved" &&
                  <button onClick={() => handleUpdate(r.id, "return_requested")}>Request Return</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowList;
