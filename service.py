from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from src.models.user import User

db = SQLAlchemy()

class Service(db.Model):
    __tablename__ = 'services'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    price = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    delivery_time = db.Column(db.String(20), nullable=False)
    image_url = db.Column(db.String(500))
    freelancer_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)
    
    # Relacionamento com usuário
    freelancer = db.relationship('User', backref=db.backref('services', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'price': self.price,
            'category': self.category,
            'delivery_time': self.delivery_time,
            'image_url': self.image_url,
            'freelancer_id': self.freelancer_id,
            'freelancer_name': self.freelancer.name if self.freelancer else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'is_active': self.is_active
        }

class ServiceReview(db.Model):
    __tablename__ = 'service_reviews'
    
    id = db.Column(db.Integer, primary_key=True)
    service_id = db.Column(db.Integer, db.ForeignKey('services.id'), nullable=False)
    client_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    rating = db.Column(db.Float, nullable=False)
    comment = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relacionamentos
    service = db.relationship('Service', backref=db.backref('reviews', lazy=True))
    client = db.relationship('User', backref=db.backref('reviews_given', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'service_id': self.service_id,
            'client_id': self.client_id,
            'client_name': self.client.name if self.client else None,
            'rating': self.rating,
            'comment': self.comment,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

