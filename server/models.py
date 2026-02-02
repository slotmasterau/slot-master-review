import os
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin
from flask_session import Session
from datetime import datetime

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL')
app.config['SECRET_KEY'] = os.environ.get('SESSION_SECRET', 'default_secret')
app.config['SESSION_TYPE'] = 'sqlalchemy'

db = SQLAlchemy(app)
app.config['SESSION_SQLALCHEMY'] = db
Session(app)

login_manager = LoginManager()
login_manager.init_app(app)

class User(UserMixin, db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    is_admin = db.Column(db.Boolean, default=True)

class Slot(db.Model):
    __tablename__ = 'slots'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    provider = db.Column(db.String(100), nullable=False)
    rtp = db.Column(db.String(20), nullable=False)
    volatility = db.Column(db.String(50), nullable=False)
    max_win = db.Column(db.String(100))
    rating = db.Column(db.Integer, default=0)
    content = db.Column(db.Text, nullable=False)
    pros = db.Column(db.JSON, default=[])
    cons = db.Column(db.JSON, default=[])
    affiliate_link = db.Column(db.String(500))
    image_url = db.Column(db.String(500))
    meta_title = db.Column(db.String(200))
    meta_description = db.Column(db.String(500))
    is_featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Casino(db.Model):
    __tablename__ = 'casinos'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    rating = db.Column(db.Integer, default=0)
    content = db.Column(db.Text, nullable=False)
    pros = db.Column(db.JSON, default=[])
    cons = db.Column(db.JSON, default=[])
    affiliate_link = db.Column(db.String(500))
    image_url = db.Column(db.String(500))
    license = db.Column(db.String(100))
    payment_methods = db.Column(db.String(200))
    meta_title = db.Column(db.String(200))
    meta_description = db.Column(db.String(500))
    is_featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Post(db.Model):
    __tablename__ = 'posts'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    content = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(500))
    meta_title = db.Column(db.String(200))
    meta_description = db.Column(db.String(500))
    published = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
