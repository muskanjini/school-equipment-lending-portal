from flask import Blueprint, request, jsonify
from models import Equipment, BorrowRequest
from db import db

equipment_bp = Blueprint("equipment", __name__)

# GET all equipment
@equipment_bp.route("/equipment", methods=["GET"])
def get_equipment():
    eqs = Equipment.query.all()
    return jsonify([{
        "id": e.id,
        "name": e.name,
        "category": e.category,
        "condition": e.condition,
        "quantity": e.quantity,
        "available": e.available
    } for e in eqs])

# ADD new equipment
@equipment_bp.route("/equipment", methods=["POST"])
def add_equipment():
    data = request.json
    required_fields = ("name","category","condition","quantity")
    # Check required fields
    for field in required_fields:
        if field not in data or str(data[field]).strip() == "":
            return jsonify({"message":f"Missing field: {field}"}),400
    # Validate quantity
    try:
        quantity = int(data["quantity"])
        if quantity < 0: return jsonify({"message":"Quantity must be non-negative"}),400
    except:
        return jsonify({"message":"Quantity must be a number"}),400

    eq = Equipment(
        name=data["name"].strip(),
        category=data["category"].strip(),
        condition=data["condition"].strip(),
        quantity=quantity,
        available=quantity
    )
    db.session.add(eq)
    db.session.commit()
    return jsonify({"message":"Equipment added","equipment":{
        "id": eq.id,
        "name": eq.name,
        "category": eq.category,
        "condition": eq.condition,
        "quantity": eq.quantity,
        "available": eq.available
    }}),201

# UPDATE equipment
@equipment_bp.route("/equipment/<int:id>", methods=["PUT"])
def update_equipment(id):
    eq = Equipment.query.get(id)
    if not eq:
        return jsonify({"message":"Equipment not found"}),404

    data = request.json
    # Update fields if present
    if "name" in data and str(data["name"]).strip() != "":
        eq.name = data["name"].strip()
    if "category" in data and str(data["category"]).strip() != "":
        eq.category = data["category"].strip()
    if "condition" in data and str(data["condition"]).strip() != "":
        eq.condition = data["condition"].strip()
    if "quantity" in data:
        try:
            new_qty = int(data["quantity"])
            if new_qty < 0: return jsonify({"message":"Quantity must be non-negative"}),400
            # Update available quantity proportionally
            eq.available += new_qty - eq.quantity
            eq.quantity = new_qty
        except:
            return jsonify({"message":"Quantity must be a number"}),400

    db.session.commit()
    return jsonify({"message":"Equipment updated successfully","equipment":{
        "id": eq.id,
        "name": eq.name,
        "category": eq.category,
        "condition": eq.condition,
        "quantity": eq.quantity,
        "available": eq.available
    }})

# DELETE equipment
@equipment_bp.route("/equipment/<int:id>", methods=["DELETE"])
def delete_equipment(id):
    eq = Equipment.query.get(id)
    if not eq:
        return jsonify({"message":"Equipment not found"}),404
    # Delete borrow requests associated with this equipment
    BorrowRequest.query.filter_by(equipment_id=eq.id).delete()
    db.session.delete(eq)
    db.session.commit()
    return jsonify({"message":"Equipment deleted successfully"})
