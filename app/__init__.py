from flask import Flask, render_template
from .config import Config
from .extensions import db, migrate, login_manager, bcrypt
from .models import User
from app.auth import auth
from flask_login import login_required, current_user
from app.routes.location import location
from app.routes.email import email


def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    bcrypt.init_app(app)

    app.register_blueprint(auth)
    app.register_blueprint(location)
    app.register_blueprint(email)

    @app.route("/")
    def home():
        return render_template("index.html")

    @app.route("/dashboard")
    @login_required
    def dashboard():

        return render_template(
            "dashboard/dashboard.html",
            user=current_user
        )

    return app