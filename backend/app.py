from flask import Flask
from flask_cors import CORS
from models import db
from routes.auth_routes import auth_bp
from routes.equipment_routes import equipment_bp
from routes.request_routes import request_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
CORS(app)

# Register routes
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(equipment_bp, url_prefix="/api/equipment")
app.register_blueprint(request_bp, url_prefix="/api/request")

@app.route('/')
def home():
    return {"message": "School Equipment Lending Portal API running"}

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
