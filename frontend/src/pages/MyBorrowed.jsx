import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../App";

function MyBorrowed() {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);

  // Prevent crash if user not loaded
  if (!user) return <p>Loading user info...</p>;

  // Fetch borrow requests of this user
  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/borrow");
      // Filter only requests for this user
      const myRequests = res.data.filter(r => Number(r.user_id) === Number(user.id));
      setRequests(myRequests);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Confirm return when admin requested
  const handleReturnConfirm = async (id) => {
    try {
      await axios.put(`http://localhost:5000/borrow/${id}`, { status: "returned" });
      fetchRequests();
    } catch (err) {
      console.error("Error updating request:", err);
    }
  };

  return (
    <div className="dashboard">
      <h2>My Borrowed Items</h2>
      <table>
        <thead>
          <tr>
            <th>Equipment</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.length > 0 ? requests.map(r => (
            <tr key={r.id}>
              <td>{r.equipment}</td>
              <td>{r.quantity}</td>
              <td>{r.status}</td>
              <td>
                {r.status === "return_requested" && (
                  <button onClick={() => handleReturnConfirm(r.id)}>
                    Confirm Return
                  </button>
                )}
                {r.status === "approved" && <span>Currently Borrowed</span>}
                {r.status === "returned" && <span>Returned</span>}
                {r.status === "pending" && <span>Pending Approval</span>}
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={4}>No borrowed items</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyBorrowed;
