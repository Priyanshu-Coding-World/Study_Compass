import os
import logging
from flask import Flask, render_template, request, redirect, url_for, flash, session, jsonify
from flask_mail import Mail, Message
from models import (
    resources_data, forum_topics, forum_posts, users, 
    career_jobs, career_paths, career_quiz_questions
)
from forms import ContactForm, ResourceSubmissionForm, ForumPostForm, SearchForm
from utils import send_notification_email, search_content, get_resources_by_category

# Configure logging
logging.basicConfig(level=logging.DEBUG)

# Create Flask app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key")

# Configure Flask-Mail
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.environ.get('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.environ.get('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.environ.get('MAIL_DEFAULT_SENDER', 'noreply@studentscompass.com')

# Initialize Flask-Mail
mail = Mail(app)

@app.route('/')
def index():
    featured_resources = resources_data[:3]
    recent_forum_topics = forum_topics[:3]
    return render_template('index.html', 
                          featured_resources=featured_resources, 
                          recent_forum_topics=recent_forum_topics)

@app.route('/resources')
def resources():
    category = request.args.get('category', 'all')
    level = request.args.get('level', 'all')
    
    if category != 'all' or level != 'all':
        filtered_resources = [r for r in resources_data 
                              if (category == 'all' or r['category'] == category)
                              and (level == 'all' or r['level'] == level)]
    else:
        filtered_resources = resources_data
        
    categories = sorted(set(r['category'] for r in resources_data))
    levels = sorted(set(r['level'] for r in resources_data))
    
    return render_template('resources.html', 
                          resources=filtered_resources,
                          categories=categories,
                          levels=levels,
                          selected_category=category,
                          selected_level=level)

@app.route('/study-tools')
def study_tools():
    return render_template('study_tools/index.html')

@app.route('/study-tools/gpa-calculator')
def gpa_calculator():
    return render_template('study_tools/gpa_calculator.html')

@app.route('/study-tools/timetable-builder')
def timetable_builder():
    return render_template('study_tools/timetable_builder.html')

@app.route('/study-tools/flashcard-generator')
def flashcard_generator():
    return render_template('study_tools/flashcard_generator.html')

@app.route('/study-tools/citation-generator')
def citation_generator():
    return render_template('study_tools/citation_generator.html')

@app.route('/career')
def career():
    return render_template('career/index.html', career_paths=career_paths)

@app.route('/career/quiz')
def career_quiz():
    return render_template('career/quiz.html', quiz_questions=career_quiz_questions)

@app.route('/career/jobs')
def career_jobs():
    category = request.args.get('category', 'all')
    
    if category != 'all':
        filtered_jobs = [j for j in career_jobs if j['category'] == category]
    else:
        filtered_jobs = career_jobs
        
    categories = sorted(set(j['category'] for j in career_jobs))
    
    return render_template('career/jobs.html', 
                          jobs=filtered_jobs,
                          categories=categories,
                          selected_category=category)

@app.route('/forum')
def forum():
    return render_template('forum/index.html', topics=forum_topics)

@app.route('/forum/topic/<int:topic_id>')
def forum_topic(topic_id):
    topic = next((t for t in forum_topics if t['id'] == topic_id), None)
    if not topic:
        flash('Topic not found', 'danger')
        return redirect(url_for('forum'))
    
    topic_posts = [p for p in forum_posts if p['topic_id'] == topic_id]
    form = ForumPostForm()
    
    return render_template('forum/topic.html', 
                          topic=topic, 
                          posts=topic_posts,
                          form=form)

@app.route('/forum/post', methods=['POST'])
def create_post():
    form = ForumPostForm()
    if form.validate_on_submit():
        topic_id = int(form.topic_id.data)
        
        # Get the next available post ID
        post_id = max([p['id'] for p in forum_posts], default=0) + 1
        
        # Create new post
        new_post = {
            'id': post_id,
            'topic_id': topic_id,
            'author': form.author.data,
            'content': form.content.data,
            'date': form.date.data
        }
        
        forum_posts.append(new_post)
        flash('Post created successfully', 'success')
        
        return redirect(url_for('forum_topic', topic_id=topic_id))
    
    flash('Error creating post', 'danger')
    return redirect(url_for('forum'))

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    if form.validate_on_submit():
        try:
            # Send email notification
            send_notification_email(
                mail,
                subject=f"Contact Form Submission: {form.subject.data}",
                content=f"Name: {form.name.data}\nEmail: {form.email.data}\nMessage: {form.message.data}"
            )
            flash('Your message has been sent successfully!', 'success')
            return redirect(url_for('contact'))
        except Exception as e:
            logging.error(f"Error sending email: {str(e)}")
            flash('An error occurred. Please try again later.', 'danger')
    
    return render_template('contact.html', form=form)

@app.route('/submit-resource', methods=['GET', 'POST'])
def submit_resource():
    form = ResourceSubmissionForm()
    
    # Populate the form category and level choices
    form.category.choices = [(c, c) for c in sorted(set(r['category'] for r in resources_data))]
    form.level.choices = [(l, l) for l in sorted(set(r['level'] for r in resources_data))]
    
    if form.validate_on_submit():
        try:
            # Send email notification
            send_notification_email(
                mail,
                subject=f"New Resource Submission: {form.title.data}",
                content=f"Title: {form.title.data}\nURL: {form.url.data}\nCategory: {form.category.data}\nLevel: {form.level.data}\nDescription: {form.description.data}\nSubmitted by: {form.submitter_name.data} ({form.submitter_email.data})"
            )
            flash('Your resource has been submitted successfully!', 'success')
            return redirect(url_for('submit_resource'))
        except Exception as e:
            logging.error(f"Error sending email: {str(e)}")
            flash('An error occurred. Please try again later.', 'danger')
    
    return render_template('submit_resource.html', form=form)

@app.route('/search', methods=['GET', 'POST'])
def search():
    form = SearchForm()
    results = []
    
    if form.validate_on_submit() or request.args.get('q'):
        query = form.q.data or request.args.get('q')
        results = search_content(query)
        
    return render_template('search_results.html', 
                          form=form, 
                          results=results, 
                          query=request.args.get('q', ''))

@app.errorhandler(404)
def page_not_found(e):
    return render_template('error.html', error_code=404, message="Page not found"), 404

@app.errorhandler(500)
def server_error(e):
    return render_template('error.html', error_code=500, message="Internal server error"), 500

# API endpoints for AJAX requests
@app.route('/api/resources/<category>')
def api_resources_by_category(category):
    resources = get_resources_by_category(category)
    return jsonify(resources)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
