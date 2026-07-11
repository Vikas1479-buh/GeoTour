from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_login import LoginManager
from flask_bcrypt import Bcrypt

db = SQLAlchemy()

migrate = Migrate()

bcrypt = Bcrypt()

login_manager = LoginManager()

login_manager.login_view = "auth.login"


from app.models.user import User


@login_manager.user_loader
def load_user(user_id):

    return User.query.get(int(user_id))