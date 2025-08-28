import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from src.models.user import db, User
from src.models.service import Service, ServiceReview
from src.main import app

def seed_database():
    with app.app_context():
        # Limpar dados existentes
        ServiceReview.query.delete()
        Service.query.delete()
        User.query.delete()
        
        # Criar usuários freelancers
        freelancers = [
            User(username='ana_silva', email='ana@email.com', name='Ana Silva', user_type='freelancer', bio='Designer gráfica especializada em identidade visual', is_verified=True),
            User(username='carlos_santos', email='carlos@email.com', name='Carlos Santos', user_type='freelancer', bio='Desenvolvedor full-stack com 5 anos de experiência', is_verified=True),
            User(username='maria_oliveira', email='maria@email.com', name='Maria Oliveira', user_type='freelancer', bio='Especialista em marketing digital e redes sociais', is_verified=True),
            User(username='joao_pereira', email='joao@email.com', name='João Pereira', user_type='freelancer', bio='Locutor profissional e produtor de áudio', is_verified=True),
            User(username='lucia_costa', email='lucia@email.com', name='Lucia Costa', user_type='freelancer', bio='Editora de vídeo e motion designer', is_verified=True),
            User(username='pedro_lima', email='pedro@email.com', name='Pedro Lima', user_type='freelancer', bio='Tradutor especializado em inglês e espanhol', is_verified=True)
        ]
        
        for freelancer in freelancers:
            db.session.add(freelancer)
        
        db.session.commit()
        
        # Criar serviços
        services = [
            Service(
                title='Eu vou criar um logo profissional para sua empresa',
                description='Criação de logotipo profissional com até 3 opções de design, arquivos em alta resolução e manual de identidade visual básico.',
                price=45.0,
                category='Design',
                delivery_time='2 dias',
                image_url='https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop',
                freelancer_id=1
            ),
            Service(
                title='Eu vou desenvolver seu site responsivo',
                description='Desenvolvimento de site responsivo com HTML, CSS e JavaScript. Inclui até 5 páginas e otimização para SEO.',
                price=150.0,
                category='Programação',
                delivery_time='5 dias',
                image_url='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
                freelancer_id=2
            ),
            Service(
                title='Eu vou criar conteúdo para suas redes sociais',
                description='Criação de 30 posts para Instagram e Facebook, com design personalizado e copy otimizado para engajamento.',
                price=35.0,
                category='Marketing',
                delivery_time='1 dia',
                image_url='https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
                freelancer_id=3
            ),
            Service(
                title='Eu vou gravar locução profissional',
                description='Gravação de locução profissional para comerciais, vídeos institucionais ou podcasts. Até 2 minutos de áudio.',
                price=60.0,
                category='Áudio',
                delivery_time='3 dias',
                image_url='https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=200&fit=crop',
                freelancer_id=4
            ),
            Service(
                title='Eu vou editar seus vídeos profissionalmente',
                description='Edição profissional de vídeos com cortes, transições, trilha sonora e correção de cor. Até 10 minutos de vídeo final.',
                price=80.0,
                category='Vídeo',
                delivery_time='4 dias',
                image_url='https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=300&h=200&fit=crop',
                freelancer_id=5
            ),
            Service(
                title='Eu vou traduzir textos para inglês/espanhol',
                description='Tradução profissional de textos do português para inglês ou espanhol. Até 1000 palavras com revisão incluída.',
                price=25.0,
                category='Tradução',
                delivery_time='2 dias',
                image_url='https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop',
                freelancer_id=6
            )
        ]
        
        for service in services:
            db.session.add(service)
        
        db.session.commit()
        
        # Criar alguns clientes
        clients = [
            User(username='cliente1', email='cliente1@email.com', name='João Cliente', user_type='client'),
            User(username='cliente2', email='cliente2@email.com', name='Maria Cliente', user_type='client'),
            User(username='cliente3', email='cliente3@email.com', name='Pedro Cliente', user_type='client')
        ]
        
        for client in clients:
            db.session.add(client)
        
        db.session.commit()
        
        # Criar avaliações
        reviews = [
            ServiceReview(service_id=1, client_id=7, rating=4.9, comment='Excelente trabalho! Logo ficou perfeito.'),
            ServiceReview(service_id=1, client_id=8, rating=5.0, comment='Superou minhas expectativas. Recomendo!'),
            ServiceReview(service_id=2, client_id=7, rating=5.0, comment='Site ficou incrível e responsivo.'),
            ServiceReview(service_id=2, client_id=9, rating=4.8, comment='Ótimo profissional, entregou no prazo.'),
            ServiceReview(service_id=3, client_id=8, rating=4.8, comment='Posts criativos e engajamento aumentou muito.'),
            ServiceReview(service_id=3, client_id=9, rating=4.9, comment='Conteúdo de qualidade, parabéns!'),
            ServiceReview(service_id=4, client_id=7, rating=4.9, comment='Voz perfeita para meu comercial.'),
            ServiceReview(service_id=5, client_id=8, rating=4.7, comment='Edição profissional, ficou ótimo.'),
            ServiceReview(service_id=6, client_id=9, rating=4.8, comment='Tradução precisa e bem revisada.')
        ]
        
        for review in reviews:
            db.session.add(review)
        
        db.session.commit()
        
        print("Banco de dados populado com sucesso!")

if __name__ == '__main__':
    seed_database()

