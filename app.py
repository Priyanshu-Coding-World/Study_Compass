import os
import logging
from flask import Flask, render_template, request, redirect, url_for, flash, session, jsonify
from flask_mail import Mail, Message
from flask_wtf.csrf import CSRFProtect

# Configure logging
logging.basicConfig(level=logging.DEBUG)

# Create Flask app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "default-dev-key")

# Configure Flask-Mail
app.config['MAIL_SERVER'] = os.environ.get('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT'] = int(os.environ.get('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.environ.get('MAIL_USERNAME', '')
app.config['MAIL_PASSWORD'] = os.environ.get('MAIL_PASSWORD', '')
app.config['MAIL_DEFAULT_SENDER'] = os.environ.get('MAIL_DEFAULT_SENDER', 'noreply@studentscompass.com')

# Initialize extensions
mail = Mail(app)
csrf = CSRFProtect(app)

# Import models and set up in-memory data storage
from models import Resource, ForumTopic, ForumPost, CareerPath, User
from forms import ContactForm, ResourceSubmissionForm, ForumPostForm, ForumTopicForm
from utils import get_resources_by_category, search_all_content

# Routes
@app.route('/')
def index():
    featured_resources = Resource.get_featured()
    recent_forum_topics = ForumTopic.get_recent(3)
    return render_template('index.html', 
                           featured_resources=featured_resources, 
                           recent_forum_topics=recent_forum_topics)

@app.route('/resources')
def resources():
    category = request.args.get('category', 'all')
    level = request.args.get('level', 'all')
    
    resources_list = get_resources_by_category(category, level)
    categories = Resource.get_all_categories()
    levels = Resource.get_all_levels()
    
    return render_template('resources.html', 
                           resources=resources_list,
                           categories=categories,
                           levels=levels,
                           selected_category=category,
                           selected_level=level)

@app.route('/study-tools')
def study_tools():
    return render_template('study_tools.html')

@app.route('/gpa-calculator')
def gpa_calculator():
    return render_template('gpa_calculator.html')

@app.route('/timetable-builder')
def timetable_builder():
    return render_template('timetable_builder.html')

@app.route('/flashcard-generator')
def flashcard_generator():
    return render_template('flashcard_generator.html')

@app.route('/citation-generator')
def citation_generator():
    return render_template('citation_generator.html')

@app.route('/career')
def career():
    career_paths = CareerPath.get_all()
    return render_template('career.html', career_paths=career_paths)

@app.route('/career-quiz')
def career_quiz():
    return render_template('career_quiz.html')

@app.route('/forum')
def forum():
    topics = ForumTopic.get_all()
    return render_template('forum.html', topics=topics)

@app.route('/forum/topic/<int:topic_id>')
def forum_topic(topic_id):
    topic = ForumTopic.get_by_id(topic_id)
    if not topic:
        flash('Topic not found', 'danger')
        return redirect(url_for('forum'))
    
    posts = ForumPost.get_by_topic_id(topic_id)
    form = ForumPostForm()
    
    return render_template('forum_topic.html', 
                           topic=topic, 
                           posts=posts, 
                           form=form)

@app.route('/forum/new-topic', methods=['GET', 'POST'])
def new_forum_topic():
    form = ForumTopicForm()
    
    if form.validate_on_submit():
        title = form.title.data
        content = form.content.data
        author = form.author.data
        
        topic_id = ForumTopic.create(title, content, author)
        
        flash('Topic created successfully!', 'success')
        return redirect(url_for('forum_topic', topic_id=topic_id))
    
    return render_template('forum_post.html', form=form, is_new_topic=True)

@app.route('/forum/topic/<int:topic_id>/reply', methods=['POST'])
def forum_reply(topic_id):
    form = ForumPostForm()
    
    if form.validate_on_submit():
        content = form.content.data
        author = form.author.data
        
        ForumPost.create(topic_id, content, author)
        
        flash('Reply posted successfully!', 'success')
    
    return redirect(url_for('forum_topic', topic_id=topic_id))

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    
    if form.validate_on_submit():
        name = form.name.data
        email = form.email.data
        subject = form.subject.data
        message = form.message.data
        
        # Send email notification
        try:
            msg = Message(
                subject=f"Contact Form: {subject}",
                recipients=[os.environ.get('ADMIN_EMAIL', 'admin@studentscompass.com')],
                body=f"From: {name} ({email})\n\n{message}"
            )
            mail.send(msg)
            flash('Your message has been sent successfully!', 'success')
        except Exception as e:
            app.logger.error(f"Email error: {e}")
            flash('There was an error sending your message. Please try again later.', 'danger')
        
        return redirect(url_for('contact'))
    
    return render_template('contact.html', form=form)

@app.route('/submit-resource', methods=['GET', 'POST'])
def submit_resource():
    form = ResourceSubmissionForm()
    form.category.choices = [(cat, cat) for cat in Resource.get_all_categories()]
    form.level.choices = [(level, level) for level in Resource.get_all_levels()]
    
    if form.validate_on_submit():
        title = form.title.data
        description = form.description.data
        url = form.url.data
        category = form.category.data
        level = form.level.data
        author = form.author.data
        
        Resource.create(title, description, url, category, level, author)
        
        # Send email notification
        try:
            msg = Message(
                subject="New Resource Submission",
                recipients=[os.environ.get('ADMIN_EMAIL', 'admin@studentscompass.com')],
                body=f"New resource submitted:\n\nTitle: {title}\nURL: {url}\nCategory: {category}\nLevel: {level}\nSubmitted by: {author}"
            )
            mail.send(msg)
        except Exception as e:
            app.logger.error(f"Email error: {e}")
        
        flash('Resource submitted successfully! Thank you for your contribution.', 'success')
        return redirect(url_for('resources'))
    
    return render_template('submit_resource.html', form=form)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/search')
def search():
    query = request.args.get('q', '')
    
    if not query:
        return redirect(url_for('index'))
    
    results = search_all_content(query)
    
    return render_template('search_results.html', 
                           query=query, 
                           results=results)

# Error handlers
@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404

@app.errorhandler(500)
def server_error(e):
    return render_template('500.html'), 500

# Initialize the data
with app.app_context():
    # Initialize some sample data if needed
    Resource.initialize_sample_data()
    ForumTopic.initialize_sample_data()
    CareerPath.initialize_sample_data()
