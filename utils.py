from flask_mail import Message
from models import resources_data, forum_topics, forum_posts, career_paths, career_jobs
import logging

def send_notification_email(mail, subject, content):
    """Send notification email with specified subject and content"""
    try:
        msg = Message(
            subject=subject,
            recipients=["admin@studentscompass.com"]  # Update with actual admin email
        )
        msg.body = content
        mail.send(msg)
        logging.info(f"Notification email sent: {subject}")
        return True
    except Exception as e:
        logging.error(f"Failed to send notification email: {str(e)}")
        raise e

def search_content(query):
    """Search all content based on query string"""
    if not query or len(query) < 2:
        return []
    
    query = query.lower()
    results = []
    
    # Search resources
    for resource in resources_data:
        if (query in resource['title'].lower() or 
            query in resource['description'].lower() or 
            query in resource['category'].lower()):
            results.append({
                'type': 'resource',
                'id': resource['id'],
                'title': resource['title'],
                'description': resource['description'],
                'url': f"/resources?category={resource['category']}"
            })
    
    # Search forum topics
    for topic in forum_topics:
        if (query in topic['title'].lower() or 
            query in topic['description'].lower()):
            results.append({
                'type': 'forum',
                'id': topic['id'],
                'title': topic['title'],
                'description': topic['description'],
                'url': f"/forum/topic/{topic['id']}"
            })
    
    # Search forum posts
    for post in forum_posts:
        if query in post['content'].lower():
            # Find the topic this post belongs to
            topic = next((t for t in forum_topics if t['id'] == post['topic_id']), None)
            if topic:
                results.append({
                    'type': 'forum_post',
                    'id': post['id'],
                    'title': f"Reply in: {topic['title']}",
                    'description': post['content'][:100] + '...' if len(post['content']) > 100 else post['content'],
                    'url': f"/forum/topic/{post['topic_id']}"
                })
    
    # Search career paths
    for path in career_paths:
        if (query in path['title'].lower() or 
            query in path['description'].lower()):
            results.append({
                'type': 'career_path',
                'id': path['id'],
                'title': path['title'],
                'description': path['description'],
                'url': f"/career"
            })
    
    # Search career jobs
    for job in career_jobs:
        if (query in job['title'].lower() or 
            query in job['description'].lower() or
            query in job['company'].lower() or
            query in job['category'].lower()):
            results.append({
                'type': 'job',
                'id': job['id'],
                'title': job['title'],
                'description': f"{job['company']} - {job['location']}",
                'url': f"/career/jobs?category={job['category']}"
            })
    
    return results

def get_resources_by_category(category):
    """Get resources filtered by category"""
    if category == 'all':
        return resources_data
    return [r for r in resources_data if r['category'] == category]
