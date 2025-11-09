import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../App";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [equipment,setEquipment] = useState([]);
  const navigate = useNavigate();

  const fetchEquipment = ()=>{
    axios.get("http://localhost:5000/equipment").then(res=>setEquipment(res.data));
  };

  useEffect(()=>{ fetchEquipment(); },[]);

  const handleDelete = (id)=>{
    if(window.confirm("Delete this equipment?")){
      axios.delete(`http://localhost:5000/equipment/${id}`).then(()=>fetchEquipment());
    }
  };

  const handleEdit = (e)=>{
    navigate(`/add-equipment?id=${e.id}`);
  };

  return (
    <div className="dashboard">
      <h2>Available Equipment</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Category</th><th>Condition</th><th>Total</th><th>Available</th>
            {user.role==="student" && <th>Action</th>}
            {user.role==="admin" && <th>Admin Action</th>}
          </tr>
        </thead>
        <tbody>
          {equipment.map(e=>(
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.category}</td>
              <td>{e.condition}</td>
              <td>{e.quantity}</td>
              <td>{e.available}</td>
              {user.role==="student" && <td>{e.available>0 && <Link to={`/request/${e.id}`}>Request</Link>}</td>}
              {user.role==="admin" && <td>
                <button onClick={()=>handleEdit(e)}>Edit</button>
                <button onClick={()=>handleDelete(e.id)}>Delete</button>
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
