from flask import Flask, render_template

from .config import Config
from .extensions import db, migrate, login_manager
from .models import User
from .extensions import db, migrate, login_manager, bcrypt
from app.auth import auth

def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    bcrypt.init_app(app)

    @app.route("/")
    def home():
        return render_template("index.html")
    
    app.register_blueprint(auth)

    return app