from app import app  # import your Flask app
from db import db
from models import BorrowRequest, User, Equipment

with app.app_context():  # <<-- important, provides context
    borrow_requests = BorrowRequest.query.all()
    for r in borrow_requests:
        user_obj = User.query.get(r.user_id)
        eq_obj = Equipment.query.get(r.equipment_id)
        print(
            f"id:{r.id}, user:{user_obj.username if user_obj else 'NA'}, "
            f"equipment:{eq_obj.name if eq_obj else 'NA'}, "
            f"quantity:{r.quantity}, status:{r.status}"
        )
