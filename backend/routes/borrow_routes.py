from flask import Blueprint, request, jsonify
from models import BorrowRequest, Equipment, User
from db import db

borrow_bp = Blueprint("borrow", __name__)

@borrow_bp.route("/borrow", methods=["POST"])
def borrow_request():
    data = request.json
    if not all(k in data for k in ("equipment_id","user_id","quantity")):
        return jsonify({"message":"Missing fields"}),400
    eq = Equipment.query.get(data["equipment_id"])
    if not eq: return jsonify({"message":"Equipment not found"}),404
    qty = int(data["quantity"])
    # check availability
    approved = BorrowRequest.query.filter_by(equipment_id=eq.id,status="approved").all()
    total_borrowed = sum(r.quantity for r in approved)
    if total_borrowed + qty > eq.quantity:
        return jsonify({"message":"Not enough items available"}),400
    br = BorrowRequest(equipment_id=eq.id,user_id=data["user_id"],quantity=qty)
    db.session.add(br)
    db.session.commit()
    return jsonify({"message":"Request submitted"}),201

@borrow_bp.route('/borrow', methods=['GET'])
def get_borrow_requests():
    requests = BorrowRequest.query.all()
    result = []
    for r in requests:
        user_obj = User.query.get(r.user_id)
        eq_obj = Equipment.query.get(r.equipment_id)
        result.append({
            "id": r.id,
            "equipment": Equipment.query.get(r.equipment_id).name,
            "user": User.query.get(r.user_id).username,
            "user_id":int(r.user_id),   # important
            "quantity": r.quantity,
            "status": r.status
        })
    return jsonify(result)

@borrow_bp.route("/borrow/<int:id>", methods=["PUT"])
def update_borrow_request(id):
    data = request.json
    br = BorrowRequest.query.get(id)
    if not br:
        return jsonify({"message":"Request not found"}), 404
    if "status" not in data:
        return jsonify({"message":"Missing status"}), 400

    eq = Equipment.query.get(br.equipment_id)
    if not eq:
        return jsonify({"message":"Equipment not found"}), 404
    
    new_status = data["status"]
    # Status transitions
    if data["status"] == "approved":
        # Check availability before approving
        approved = BorrowRequest.query.filter(
            BorrowRequest.equipment_id == eq.id,
            BorrowRequest.status == "approved",
            BorrowRequest.id != br.id
        ).all()
        total_borrowed = sum(r.quantity for r in approved)
        if total_borrowed + br.quantity > eq.quantity:
            return jsonify({"message":"Not enough items available"}), 400
        eq.available = eq.quantity - total_borrowed - br.quantity

    elif data["status"] == "return_requested":
        br.status = "return_requested"
        db.session.commit()
        # Admin requested return, no change to available yet
        pass

    elif data["status"] == "returned":
        # User/staff confirms return, update availability
        eq.available += br.quantity

    elif data["status"] == "rejected":
        # Request rejected, no change to availability
        pass

    # Update the borrow request status
    br.status = data["status"]
    db.session.commit()

    return jsonify({"message":"Request updated"})
