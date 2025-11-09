import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function EquipmentForm() {
  const [name,setName] = useState("");
  const [category,setCategory] = useState("");
  const [condition,setCondition] = useState("");
  const [quantity,setQuantity] = useState("");
  const [error,setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const id = new URLSearchParams(location.search).get("id");

  useEffect(()=>{
    if(id){
      axios.get("http://localhost:5000/equipment").then(res=>{
        const eq = res.data.find(e=>e.id===Number(id));
        if(eq){
          setName(eq.name); setCategory(eq.category);
          setCondition(eq.condition); setQuantity(eq.quantity);
        }
      });
    }
  },[id]);

  const handleSubmit = async e=>{
    e.preventDefault();
    if(!name||!category||!condition||!quantity) return setError("All fields required");
    try{
      if(id){
        await axios.put(`http://localhost:5000/equipment/${id}`,{
          name, category, condition, quantity:Number(quantity)
        });
      } else{
        await axios.post("http://localhost:5000/equipment",{
          name, category, condition, quantity:Number(quantity)
        });
      }
      navigate("/");
    }catch(err){ setError(err.response?.data?.message || "Error"); }
  };

  return (
    <div className="form-container">
      <h2>{id?"Edit Equipment":"Add Equipment"}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
        <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category" />
        <input value={condition} onChange={e=>setCondition(e.target.value)} placeholder="Condition" />
        <input type="number" min="1" value={quantity} onChange={e=>setQuantity(e.target.value)} placeholder="Quantity" />
        <button type="submit">{id?"Update":"Add"}</button>
      </form>
    </div>
  );
}

export default EquipmentForm;
