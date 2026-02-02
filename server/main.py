from flask import jsonify, request, session, send_from_directory
from flask_login import login_user, logout_user, current_user, login_required
from server.models import app, db, User, Slot, Casino, Post
from werkzeug.security import generate_password_hash, check_password_hash
import os
from datetime import datetime

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(username=data['username']).first()
    if user and check_password_hash(user.password, data['password']):
        login_user(user)
        return jsonify({'id': user.id, 'username': user.username, 'isAdmin': user.is_admin})
    return jsonify({'message': 'Login failed'}), 401

@app.route('/api/auth/logout', methods=['POST'])
@login_required
def logout():
    logout_user()
    return jsonify({'message': 'Logged out'})

@app.route('/api/auth/me')
def me():
    if current_user.is_authenticated:
        return jsonify({'id': current_user.id, 'username': current_user.username, 'isAdmin': current_user.is_admin})
    return jsonify(None)

@app.route('/api/slots')
def list_slots():
    limit = request.args.get('limit', type=int)
    featured = request.args.get('featured') == 'true'
    query = Slot.query
    if featured:
        query = query.filter_by(is_featured=True)
    if limit:
        query = query.limit(limit)
    slots = query.all()
    return jsonify([{'id': s.id, 'title': s.title, 'slug': s.slug, 'provider': s.provider, 'rtp': s.rtp, 'volatility': s.volatility, 'maxWin': s.max_win, 'rating': s.rating, 'content': s.content, 'pros': s.pros, 'cons': s.cons, 'affiliateLink': s.affiliate_link, 'imageUrl': s.image_url, 'metaTitle': s.meta_title, 'metaDescription': s.meta_description, 'isFeatured': s.is_featured, 'createdAt': s.created_at.isoformat()} for s in slots])

@app.route('/api/slots/<slug>')
def get_slot(slug):
    slot = Slot.query.filter_by(slug=slug).first_or_404()
    return jsonify({'id': slot.id, 'title': slot.title, 'slug': slot.slug, 'provider': slot.provider, 'rtp': slot.rtp, 'volatility': slot.volatility, 'maxWin': slot.max_win, 'rating': slot.rating, 'content': slot.content, 'pros': slot.pros, 'cons': slot.cons, 'affiliateLink': slot.affiliate_link, 'imageUrl': slot.image_url, 'metaTitle': slot.meta_title, 'metaDescription': slot.meta_description, 'isFeatured': slot.is_featured, 'createdAt': slot.created_at.isoformat()})

@app.route('/api/casinos')
def list_casinos():
    limit = request.args.get('limit', type=int)
    featured = request.args.get('featured') == 'true'
    query = Casino.query
    if featured:
        query = query.filter_by(is_featured=True)
    if limit:
        query = query.limit(limit)
    casinos = query.all()
    return jsonify([{'id': c.id, 'title': c.title, 'slug': c.slug, 'rating': c.rating, 'content': c.content, 'pros': c.pros, 'cons': c.cons, 'affiliateLink': c.affiliate_link, 'imageUrl': c.image_url, 'license': c.license, 'paymentMethods': c.payment_methods, 'metaTitle': c.meta_title, 'metaDescription': c.meta_description, 'isFeatured': c.is_featured, 'createdAt': c.created_at.isoformat()} for c in casinos])

@app.route('/api/casinos/<slug>')
def get_casino(slug):
    casino = Casino.query.filter_by(slug=slug).first_or_404()
    return jsonify({'id': casino.id, 'title': casino.title, 'slug': casino.slug, 'rating': casino.rating, 'content': casino.content, 'pros': casino.pros, 'cons': casino.cons, 'affiliateLink': casino.affiliate_link, 'imageUrl': casino.image_url, 'license': casino.license, 'paymentMethods': casino.payment_methods, 'metaTitle': casino.meta_title, 'metaDescription': casino.meta_description, 'isFeatured': casino.is_featured, 'createdAt': casino.created_at.isoformat()})

@app.route('/api/posts')
def list_posts():
    category = request.args.get('category')
    query = Post.query
    if category:
        query = query.filter_by(category=category)
    posts = query.all()
    return jsonify([{'id': p.id, 'title': p.title, 'slug': p.slug, 'category': p.category, 'content': p.content, 'imageUrl': p.image_url, 'metaTitle': p.meta_title, 'metaDescription': p.meta_description, 'published': p.published, 'createdAt': p.created_at.isoformat()} for p in posts])

@app.route('/api/posts/<slug>')
def get_post(slug):
    post = Post.query.filter_by(slug=slug).first_or_404()
    return jsonify({'id': post.id, 'title': post.title, 'slug': post.slug, 'category': post.category, 'content': post.content, 'imageUrl': post.image_url, 'metaTitle': post.meta_title, 'metaDescription': post.meta_description, 'published': post.published, 'createdAt': post.created_at.isoformat()})

# Serve Static Files (Vite Build)
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder = os.path.join(os.getcwd(), 'dist', 'public')
    if path != "" and os.path.exists(os.path.join(static_folder, path)):
        return send_from_directory(static_folder, path)
    else:
        return send_from_directory(static_folder, 'index.html')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        # Seed Admin
        if not User.query.filter_by(username='admin').first():
            admin = User(username='admin', password=generate_password_hash('password'), is_admin=True)
            db.session.add(admin)
            db.session.commit()
    app.run(host='0.0.0.0', port=5000)
