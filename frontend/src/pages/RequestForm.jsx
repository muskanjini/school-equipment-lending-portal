import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../App";

function RequestForm() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [equipment,setEquipment] = useState(null);
  const [quantity,setQuantity] = useState(1);
  const [error,setError] = useState("");

  useEffect(()=>{
    axios.get("http://localhost:5000/equipment")
      .then(res=>{
        const eq = res.data.find(e=>e.id===Number(id));
        setEquipment(eq);
      });
  },[id]);

  const handleSubmit = async e=>{
    e.preventDefault();
    if(quantity<1 || quantity>equipment.available) return setError("Invalid quantity");
    try{
      await axios.post("http://localhost:5000/borrow",{
        equipment_id:equipment.id,
        user_id:user.id,
        quantity:Number(quantity)
      });
      navigate("/");
    } catch(err){ setError(err.response?.data?.message || "Error"); }
  };

  if(!equipment) return <p>Loading...</p>;

  return (
    <div className="form-container">
      <h2>Request: {equipment.name}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Available: {equipment.available}</label>
        <input type="number" min="1" max={equipment.available} value={quantity} onChange={e=>setQuantity(e.target.value)} />
        <button type="submit">Submit Request</button>
      </form>
    </div>
  );
}

export default RequestForm;
