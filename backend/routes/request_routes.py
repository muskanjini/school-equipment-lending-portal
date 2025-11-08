from flask import Blueprint, request, jsonify
from models import db, BorrowRequest

request_bp = Blueprint('request', __name__)

@request_bp.route('/', methods=['POST'])
def create_request():
    data = request.json
    req = BorrowRequest(user_id=data['user_id'], equipment_id=data['equipment_id'], status='pending')
    db.session.add(req)
    db.session.commit()
    return jsonify({"message": "Borrow request submitted"})

@request_bp.route('/approve/<int:id>', methods=['PUT'])
def approve_request(id):
    req = BorrowRequest.query.get(id)
    if req:
        req.status = 'approved'
        db.session.commit()
        return jsonify({"message": "Request approved"})
    return jsonify({"message": "Not found"}), 404

@request_bp.route('/return/<int:id>', methods=['PUT'])
def mark_returned(id):
    req = BorrowRequest.query.get(id)
    if req:
        req.status = 'returned'
        db.session.commit()
        return jsonify({"message": "Marked as returned"})
    return jsonify({"message": "Not found"}), 404
