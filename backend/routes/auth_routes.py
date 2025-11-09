from flask import Blueprint, request, jsonify
from models import User
from db import db

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json
    if not all(k in data for k in ("username","password","role")):
        return jsonify({"message":"Missing fields"}),400
    if User.query.filter_by(username=data["username"]).first():
        return jsonify({"message":"Username exists"}),400
    user = User(username=data["username"], password=data["password"], role=data["role"])
    db.session.add(user)
    db.session.commit()
    return jsonify({"message":"User created successfully"}),201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    if not all(k in data for k in ("username","password")):
        return jsonify({"message":"Missing fields"}),400
    user = User.query.filter_by(username=data["username"], password=data["password"]).first()
    if not user:
        return jsonify({"message":"Invalid credentials"}),401
    return jsonify({"id":user.id,"username":user.username,"role":user.role})
