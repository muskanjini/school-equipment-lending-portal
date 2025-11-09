from flask import Flask
from db import db
from flask_cors import CORS
from routes.auth_routes import auth_bp
from routes.equipment_routes import equipment_bp
from routes.borrow_routes import borrow_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///data.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
CORS(app)

db.init_app(app)

with app.app_context():
    db.create_all()

app.register_blueprint(auth_bp)
app.register_blueprint(equipment_bp)
app.register_blueprint(borrow_bp)

if __name__ == "__main__":
    app.run(debug=True)
