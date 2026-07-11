from flask import Blueprint, request, jsonify
from flask_login import login_required, current_user

from app.email.email_service import send_place_email

email = Blueprint("email", __name__)


@email.route("/send-email", methods=["POST"])
@login_required
def send_email():

    place = request.get_json()

    send_place_email(current_user.email, place)

    return jsonify({

        "success": True,

        "message": "Email sent successfully."

    })