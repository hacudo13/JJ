from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.service import Service, ServiceReview
from sqlalchemy import func

service_bp = Blueprint('service', __name__)

@service_bp.route('/services', methods=['GET'])
def get_services():
    """Listar todos os serviços ativos"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 12, type=int)
        category = request.args.get('category')
        search = request.args.get('search')
        
        query = Service.query.filter_by(is_active=True)
        
        if category:
            query = query.filter(Service.category == category)
        
        if search:
            query = query.filter(Service.title.contains(search))
        
        services = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        # Adicionar estatísticas de avaliação para cada serviço
        services_data = []
        for service in services.items:
            service_dict = service.to_dict()
            
            # Calcular média de avaliações
            avg_rating = db.session.query(func.avg(ServiceReview.rating)).filter_by(service_id=service.id).scalar()
            review_count = db.session.query(func.count(ServiceReview.id)).filter_by(service_id=service.id).scalar()
            
            service_dict['rating'] = round(avg_rating, 1) if avg_rating else 0
            service_dict['review_count'] = review_count or 0
            
            services_data.append(service_dict)
        
        return jsonify({
            'services': services_data,
            'pagination': {
                'page': services.page,
                'pages': services.pages,
                'per_page': services.per_page,
                'total': services.total,
                'has_next': services.has_next,
                'has_prev': services.has_prev
            }
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/services/<int:service_id>', methods=['GET'])
def get_service(service_id):
    """Obter detalhes de um serviço específico"""
    try:
        service = Service.query.get_or_404(service_id)
        
        if not service.is_active:
            return jsonify({'error': 'Serviço não encontrado'}), 404
        
        service_dict = service.to_dict()
        
        # Adicionar estatísticas de avaliação
        avg_rating = db.session.query(func.avg(ServiceReview.rating)).filter_by(service_id=service.id).scalar()
        review_count = db.session.query(func.count(ServiceReview.id)).filter_by(service_id=service.id).scalar()
        
        service_dict['rating'] = round(avg_rating, 1) if avg_rating else 0
        service_dict['review_count'] = review_count or 0
        
        # Adicionar avaliações recentes
        recent_reviews = ServiceReview.query.filter_by(service_id=service.id).order_by(ServiceReview.created_at.desc()).limit(5).all()
        service_dict['recent_reviews'] = [review.to_dict() for review in recent_reviews]
        
        return jsonify(service_dict)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/services', methods=['POST'])
def create_service():
    """Criar um novo serviço"""
    try:
        data = request.get_json()
        
        required_fields = ['title', 'description', 'price', 'category', 'delivery_time', 'freelancer_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Campo obrigatório: {field}'}), 400
        
        service = Service(
            title=data['title'],
            description=data['description'],
            price=data['price'],
            category=data['category'],
            delivery_time=data['delivery_time'],
            freelancer_id=data['freelancer_id'],
            image_url=data.get('image_url')
        )
        
        db.session.add(service)
        db.session.commit()
        
        return jsonify(service.to_dict()), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@service_bp.route('/services/<int:service_id>/reviews', methods=['POST'])
def create_review():
    """Criar uma avaliação para um serviço"""
    try:
        data = request.get_json()
        
        required_fields = ['client_id', 'rating']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Campo obrigatório: {field}'}), 400
        
        if not (1 <= data['rating'] <= 5):
            return jsonify({'error': 'Avaliação deve ser entre 1 e 5'}), 400
        
        review = ServiceReview(
            service_id=service_id,
            client_id=data['client_id'],
            rating=data['rating'],
            comment=data.get('comment')
        )
        
        db.session.add(review)
        db.session.commit()
        
        return jsonify(review.to_dict()), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@service_bp.route('/categories', methods=['GET'])
def get_categories():
    """Listar todas as categorias disponíveis"""
    try:
        categories = db.session.query(Service.category).distinct().filter_by(is_active=True).all()
        category_list = [cat[0] for cat in categories]
        
        return jsonify({'categories': category_list})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/services/featured', methods=['GET'])
def get_featured_services():
    """Obter serviços em destaque (com melhor avaliação)"""
    try:
        # Subquery para calcular média de avaliações
        avg_ratings = db.session.query(
            ServiceReview.service_id,
            func.avg(ServiceReview.rating).label('avg_rating'),
            func.count(ServiceReview.id).label('review_count')
        ).group_by(ServiceReview.service_id).subquery()
        
        # Query principal com join
        featured_services = db.session.query(Service, avg_ratings.c.avg_rating, avg_ratings.c.review_count)\
            .outerjoin(avg_ratings, Service.id == avg_ratings.c.service_id)\
            .filter(Service.is_active == True)\
            .order_by(avg_ratings.c.avg_rating.desc().nullslast())\
            .limit(6).all()
        
        services_data = []
        for service, avg_rating, review_count in featured_services:
            service_dict = service.to_dict()
            service_dict['rating'] = round(avg_rating, 1) if avg_rating else 0
            service_dict['review_count'] = review_count or 0
            services_data.append(service_dict)
        
        return jsonify({'services': services_data})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

