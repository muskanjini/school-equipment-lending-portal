import React from 'react';

export default function EquipmentCard({ item }) {
  return (
    <div style={{background:'white', padding:15, borderRadius:8, boxShadow:'0 2px 5px #ddd'}}>
      <h3>{item.name}</h3>
      <p>Category: {item.category}</p>
      <p>Condition: {item.condition}</p>
      <p>Quantity: {item.quantity}</p>
      <p>Status: {item.available ? 'Available' : 'Out of Stock'}</p>
    </div>
  );
}
