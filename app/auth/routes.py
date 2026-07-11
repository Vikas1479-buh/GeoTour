from flask import render_template
from app.auth import auth
from app.auth.forms import RegisterForm,LoginForm


@auth.route("/register")
def register():

    form = RegisterForm()

    return render_template(
        "auth/register.html",
        form=form
    )


@auth.route("/login")
def login():

    form = LoginForm()

    return render_template(
        "auth/login.html",
        form=form
    )