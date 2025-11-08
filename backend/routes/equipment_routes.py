from flask import Blueprint, request, jsonify
from models import db, Equipment

equipment_bp = Blueprint('equipment', __name__)

@equipment_bp.route('/', methods=['GET'])
def get_equipment():
    equipment = Equipment.query.all()
    return jsonify([{
        "id": e.id, "name": e.name, "category": e.category,
        "condition": e.condition, "quantity": e.quantity,
        "available": e.available
    } for e in equipment])

@equipment_bp.route('/', methods=['POST'])
def add_equipment():
    data = request.json
    new_item = Equipment(
        name=data['name'], category=data['category'],
        condition=data['condition'], quantity=data['quantity'],
        available=True
    )
    db.session.add(new_item)
    db.session.commit()
    return jsonify({"message": "Equipment added successfully"})

@equipment_bp.route('/<int:id>', methods=['DELETE'])
def delete_equipment(id):
    item = Equipment.query.get(id)
    if not item:
        return jsonify({"message": "Item not found"}), 404
    db.session.delete(item)
    db.session.commit()
    return jsonify({"message": "Deleted successfully"})
