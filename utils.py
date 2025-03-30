from models import Resource, ForumTopic, ForumPost, CareerPath

def get_resources_by_category(category="all", level="all"):
    """
    Get resources filtered by category and level.
    
    Args:
        category (str): The category to filter by, or "all" for all categories
        level (str): The level to filter by, or "all" for all levels
    
    Returns:
        list: Filtered list of Resource objects
    """
    resources = Resource.get_all()
    
    # Apply category filter if not "all"
    if category != "all":
        resources = [r for r in resources if r.category == category]
    
    # Apply level filter if not "all"
    if level != "all":
        resources = [r for r in resources if r.level == level]
    
    return resources

def search_all_content(query):
    """
    Search across all content types for matching query.
    
    Args:
        query (str): The search query string
    
    Returns:
        dict: Results categorized by content type
    """
    if not query or len(query) < 2:
        return {
            "resources": [],
            "forum_topics": [],
            "forum_posts": [],
            "career_paths": []
        }
    
    # Search in each content type
    resources = Resource.search(query)
    forum_topics = ForumTopic.search(query)
    forum_posts = ForumPost.search(query)
    career_paths = CareerPath.search(query)
    
    return {
        "resources": resources,
        "forum_topics": forum_topics,
        "forum_posts": forum_posts,
        "career_paths": career_paths
    }

def get_career_recommendations(interest_area, work_environment, work_style, education_willingness, skills_strengths):
    """
    Get career recommendations based on quiz answers.
    
    Args:
        interest_area (str): Primary interest area
        work_environment (str): Preferred work environment
        work_style (str): Preferred work style
        education_willingness (str): Maximum education level willing to pursue
        skills_strengths (str): Primary skills or strengths
    
    Returns:
        list: List of recommended CareerPath objects
    """
    all_careers = CareerPath.get_all()
    recommended_careers = []
    
    # Map education willingness to numerical values for comparison
    education_levels = {
        'high_school': 1,
        'associate': 2,
        'bachelor': 3,
        'master': 4,
        'doctoral': 5
    }
    
    user_education_level = education_levels.get(education_willingness, 3)
    
    # Simple recommendation algorithm
    for career in all_careers:
        score = 0
        
        # Check interest area match
        if interest_area == 'technology' and any(tech in career.title.lower() for tech in ['developer', 'software', 'data', 'it', 'computer']):
            score += 3
        elif interest_area == 'healthcare' and any(health in career.title.lower() for health in ['health', 'nurse', 'doctor', 'therapist', 'medical']):
            score += 3
        elif interest_area == 'business' and any(business in career.title.lower() for business in ['business', 'financial', 'account', 'market', 'manager']):
            score += 3
        elif interest_area == 'education' and any(edu in career.title.lower() for edu in ['teacher', 'educator', 'professor', 'instructor']):
            score += 3
        
        # Check education level match
        required_education = career.education_requirements.lower()
        if 'high school' in required_education and user_education_level >= 1:
            score += 2
        elif 'associate' in required_education and user_education_level >= 2:
            score += 2
        elif 'bachelor' in required_education and user_education_level >= 3:
            score += 2
        elif 'master' in required_education and user_education_level >= 4:
            score += 2
        elif 'doctor' in required_education and user_education_level >= 5:
            score += 2
        
        # Check skills match
        if skills_strengths == 'technical' and any(tech in ' '.join(career.skills).lower() for tech in ['program', 'technical', 'computer', 'data', 'analytical']):
            score += 2
        elif skills_strengths == 'creative' and any(creative in ' '.join(career.skills).lower() for creative in ['creative', 'design', 'art', 'writing']):
            score += 2
        elif skills_strengths == 'people' and any(people in ' '.join(career.skills).lower() for people in ['communication', 'interpersonal', 'people', 'teaching']):
            score += 2
        
        # If score is high enough, add to recommendations
        if score >= 3:
            recommended_careers.append({
                'career': career,
                'score': score
            })
    
    # Sort by score in descending order
    recommended_careers.sort(key=lambda x: x['score'], reverse=True)
    
    # Return just the career objects
    return [r['career'] for r in recommended_careers]
