from datetime import datetime
import time

# In-memory data storage
_resources = []
_forum_topics = []
_forum_posts = []
_career_paths = []
_users = []

# Global counters for IDs
_resource_id_counter = 0
_topic_id_counter = 0
_post_id_counter = 0
_career_path_id_counter = 0
_user_id_counter = 0

class Resource:
    def __init__(self, id, title, description, url, category, level, author, date_added, featured=False):
        self.id = id
        self.title = title
        self.description = description
        self.url = url
        self.category = category
        self.level = level
        self.author = author
        self.date_added = date_added
        self.featured = featured
    
    @classmethod
    def create(cls, title, description, url, category, level, author, featured=False):
        global _resource_id_counter
        _resource_id_counter += 1
        
        resource = cls(
            id=_resource_id_counter,
            title=title,
            description=description,
            url=url,
            category=category,
            level=level,
            author=author,
            date_added=datetime.now(),
            featured=featured
        )
        
        _resources.append(resource)
        return resource.id
    
    @classmethod
    def get_all(cls):
        return _resources
    
    @classmethod
    def get_by_id(cls, id):
        for resource in _resources:
            if resource.id == id:
                return resource
        return None
    
    @classmethod
    def get_by_category(cls, category):
        if category == "all":
            return _resources
        return [r for r in _resources if r.category == category]
    
    @classmethod
    def get_by_level(cls, level):
        if level == "all":
            return _resources
        return [r for r in _resources if r.level == level]
    
    @classmethod
    def get_featured(cls):
        return [r for r in _resources if r.featured]
    
    @classmethod
    def search(cls, query):
        query = query.lower()
        return [r for r in _resources if (
            query in r.title.lower() or 
            query in r.description.lower() or 
            query in r.category.lower() or
            query in r.level.lower()
        )]
    
    @classmethod
    def get_all_categories(cls):
        categories = set(r.category for r in _resources)
        return sorted(list(categories))
    
    @classmethod
    def get_all_levels(cls):
        levels = set(r.level for r in _resources)
        return sorted(list(levels))
    
    @classmethod
    def initialize_sample_data(cls):
        # Only initialize if no resources exist yet
        if not _resources:
            # Mathematics resources
            cls.create(
                "Khan Academy - Calculus",
                "Comprehensive learning resources for calculus, from limits to integration.",
                "https://www.khanacademy.org/math/calculus-1",
                "Mathematics",
                "College",
                "Admin",
                featured=True
            )
            cls.create(
                "MIT OpenCourseWare - Linear Algebra",
                "Full course materials for MIT's linear algebra course.",
                "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/",
                "Mathematics",
                "College",
                "Admin"
            )
            
            # Science resources
            cls.create(
                "Physics Classroom",
                "Interactive tutorials and concept builders for high school physics.",
                "https://www.physicsclassroom.com/",
                "Science",
                "High School",
                "Admin",
                featured=True
            )
            cls.create(
                "Crash Course - Biology",
                "Video series covering all major biology topics in an engaging format.",
                "https://www.youtube.com/playlist?list=PL3EED4C1D684D3ADF",
                "Science",
                "High School",
                "Admin"
            )
            
            # Programming resources
            cls.create(
                "freeCodeCamp",
                "Free interactive coding tutorials for web development and programming.",
                "https://www.freecodecamp.org/",
                "Programming",
                "All Levels",
                "Admin",
                featured=True
            )
            cls.create(
                "CS50 - Harvard's Introduction to Computer Science",
                "Comprehensive introduction to computer science and programming.",
                "https://cs50.harvard.edu/x/",
                "Programming",
                "College",
                "Admin"
            )
            
            # Language resources
            cls.create(
                "Duolingo",
                "Free language learning platform with interactive exercises.",
                "https://www.duolingo.com/",
                "Languages",
                "All Levels",
                "Admin"
            )
            
            # History resources
            cls.create(
                "Crash Course - World History",
                "Video series covering major world history topics.",
                "https://www.youtube.com/playlist?list=PLBDA2E52FB1EF80C9",
                "History",
                "High School",
                "Admin"
            )
            
            # Career resources
            cls.create(
                "LinkedIn Learning",
                "Professional courses for career development and skill-building.",
                "https://www.linkedin.com/learning/",
                "Career",
                "All Levels",
                "Admin"
            )
            
            # Test Prep resources
            cls.create(
                "College Board - SAT Preparation",
                "Official SAT test preparation resources and practice tests.",
                "https://www.collegeboard.org/",
                "Test Prep",
                "High School",
                "Admin"
            )


class ForumTopic:
    def __init__(self, id, title, content, author, date_created, views=0):
        self.id = id
        self.title = title
        self.content = content
        self.author = author
        self.date_created = date_created
        self.views = views
    
    @classmethod
    def create(cls, title, content, author):
        global _topic_id_counter
        _topic_id_counter += 1
        
        topic = cls(
            id=_topic_id_counter,
            title=title,
            content=content,
            author=author,
            date_created=datetime.now(),
            views=0
        )
        
        _forum_topics.append(topic)
        return topic.id
    
    @classmethod
    def get_all(cls):
        return sorted(_forum_topics, key=lambda t: t.date_created, reverse=True)
    
    @classmethod
    def get_by_id(cls, id):
        for topic in _forum_topics:
            if topic.id == id:
                topic.views += 1
                return topic
        return None
    
    @classmethod
    def get_recent(cls, limit=5):
        return sorted(_forum_topics, key=lambda t: t.date_created, reverse=True)[:limit]
    
    @classmethod
    def search(cls, query):
        query = query.lower()
        return [t for t in _forum_topics if (
            query in t.title.lower() or 
            query in t.content.lower()
        )]
    
    @classmethod
    def initialize_sample_data(cls):
        # Only initialize if no topics exist yet
        if not _forum_topics:
            # Create some initial forum topics
            topic1_id = cls.create(
                "Tips for Effective Study Habits",
                "I'm struggling with maintaining consistent study habits. What techniques have worked for you in staying organized and motivated?",
                "StudyStruggler"
            )
            topic2_id = cls.create(
                "Computer Science vs. Information Technology - Career Paths",
                "I'm trying to decide between majoring in Computer Science or Information Technology. Could anyone share insights about the career opportunities and differences between these fields?",
                "FutureTechie"
            )
            topic3_id = cls.create(
                "Recommended Resources for Learning Calculus",
                "I'm having a difficult time understanding calculus concepts in my college course. Can anyone recommend good online resources, textbooks, or study methods that helped them master calculus?",
                "MathNewbie"
            )
            
            # Add some initial replies to the topics
            ForumPost.create(
                topic1_id,
                "The Pomodoro Technique has worked wonders for me! It involves studying intensely for 25 minutes, then taking a 5-minute break. After 4 cycles, take a longer 15-30 minute break. It helps maintain focus and prevents burnout.",
                "ProductivityPro"
            )
            ForumPost.create(
                topic1_id,
                "Creating a dedicated study space and sticking to a consistent schedule helped me a lot. Also, I use the 'active recall' method - instead of just re-reading materials, I quiz myself on what I've learned.",
                "OrganizedLearner"
            )
            ForumPost.create(
                topic2_id,
                "Computer Science tends to be more theoretical and focuses on algorithmic thinking, software development, and mathematical concepts. Information Technology is generally more applied, dealing with implementing and managing technology systems for organizations. Both have excellent career prospects, but CS might give you more flexibility if you're interested in software development.",
                "TechCareerAdvisor"
            )
            ForumPost.create(
                topic3_id,
                "Khan Academy saved my calculus grade! Their videos explain concepts step-by-step, and they have practice problems to reinforce your understanding. Paul's Online Math Notes is another excellent free resource that goes into more depth.",
                "CalcSurvivor"
            )


class ForumPost:
    def __init__(self, id, topic_id, content, author, date_created):
        self.id = id
        self.topic_id = topic_id
        self.content = content
        self.author = author
        self.date_created = date_created
    
    @classmethod
    def create(cls, topic_id, content, author):
        global _post_id_counter
        _post_id_counter += 1
        
        post = cls(
            id=_post_id_counter,
            topic_id=topic_id,
            content=content,
            author=author,
            date_created=datetime.now()
        )
        
        _forum_posts.append(post)
        return post.id
    
    @classmethod
    def get_all(cls):
        return _forum_posts
    
    @classmethod
    def get_by_id(cls, id):
        for post in _forum_posts:
            if post.id == id:
                return post
        return None
    
    @classmethod
    def get_by_topic_id(cls, topic_id):
        return sorted([p for p in _forum_posts if p.topic_id == topic_id], 
                      key=lambda p: p.date_created)
    
    @classmethod
    def search(cls, query):
        query = query.lower()
        return [p for p in _forum_posts if query in p.content.lower()]


class CareerPath:
    def __init__(self, id, title, description, education_requirements, skills, salary_range, growth_outlook):
        self.id = id
        self.title = title
        self.description = description
        self.education_requirements = education_requirements
        self.skills = skills
        self.salary_range = salary_range
        self.growth_outlook = growth_outlook
    
    @classmethod
    def create(cls, title, description, education_requirements, skills, salary_range, growth_outlook):
        global _career_path_id_counter
        _career_path_id_counter += 1
        
        career_path = cls(
            id=_career_path_id_counter,
            title=title,
            description=description,
            education_requirements=education_requirements,
            skills=skills,
            salary_range=salary_range,
            growth_outlook=growth_outlook
        )
        
        _career_paths.append(career_path)
        return career_path.id
    
    @classmethod
    def get_all(cls):
        return _career_paths
    
    @classmethod
    def get_by_id(cls, id):
        for career_path in _career_paths:
            if career_path.id == id:
                return career_path
        return None
    
    @classmethod
    def search(cls, query):
        query = query.lower()
        return [c for c in _career_paths if (
            query in c.title.lower() or 
            query in c.description.lower() or
            any(query in skill.lower() for skill in c.skills)
        )]
    
    @classmethod
    def initialize_sample_data(cls):
        # Only initialize if no career paths exist yet
        if not _career_paths:
            # Technology careers
            cls.create(
                "Software Developer",
                "Design, build, and maintain computer programs and applications. Work in various industries developing software solutions for diverse needs.",
                "Bachelor's degree in Computer Science, Software Engineering, or related field. Some positions may accept self-taught developers with strong portfolios.",
                ["Programming languages (Python, Java, JavaScript, etc.)", "Problem-solving", "Algorithms and data structures", "Version control (Git)", "Software testing", "Communication"],
                "$65,000 - $150,000+",
                "Much faster than average (22% growth projected through 2030)"
            )
            cls.create(
                "Data Scientist",
                "Analyze and interpret complex data to help organizations make better decisions. Combine statistics, mathematics, and programming to extract insights from data.",
                "Master's or PhD in Data Science, Statistics, Computer Science, or related field. Some positions may accept Bachelor's degree with relevant experience.",
                ["Statistical analysis", "Machine learning", "Python/R programming", "Data visualization", "SQL", "Problem-solving", "Communication"],
                "$85,000 - $170,000+",
                "Much faster than average (31% growth projected through 2030)"
            )
            
            # Healthcare careers
            cls.create(
                "Registered Nurse",
                "Provide and coordinate patient care, educate patients about various health conditions, and provide advice and emotional support to patients and their families.",
                "Associate's or Bachelor's degree in Nursing and passing the NCLEX-RN exam. Many specialized roles require Bachelor's degree (BSN).",
                ["Patient care", "Critical thinking", "Communication", "Attention to detail", "Compassion", "Physical stamina", "Technical skills"],
                "$55,000 - $110,000+",
                "Faster than average (9% growth projected through 2030)"
            )
            cls.create(
                "Physical Therapist",
                "Help injured or ill people improve movement and manage pain. Work with patients to increase mobility, reduce pain, restore function, and prevent disability.",
                "Doctor of Physical Therapy (DPT) degree and state licensure required.",
                ["Anatomy knowledge", "Physical stamina", "Communication", "Compassion", "Time management", "Interpersonal skills"],
                "$70,000 - $120,000+",
                "Much faster than average (21% growth projected through 2030)"
            )
            
            # Business careers
            cls.create(
                "Financial Analyst",
                "Guide businesses and individuals in making investment decisions. Assess the performance of stocks, bonds, and other types of investments.",
                "Bachelor's degree in Finance, Economics, Accounting, or related field. Many positions prefer MBA or relevant certification (CFA).",
                ["Financial modeling", "Financial statement analysis", "Statistical analysis", "Problem-solving", "Communication", "Attention to detail"],
                "$60,000 - $130,000+",
                "Faster than average (6% growth projected through 2030)"
            )
            cls.create(
                "Marketing Manager",
                "Plan and direct marketing efforts for organizations. Identify potential markets, develop pricing strategies, and oversee product development.",
                "Bachelor's degree in Marketing, Business, or related field. Many senior positions prefer MBA.",
                ["Strategic thinking", "Creativity", "Communication", "Project management", "Data analysis", "Social media literacy"],
                "$65,000 - $150,000+",
                "Faster than average (10% growth projected through 2030)"
            )
            
            # Education careers
            cls.create(
                "High School Teacher",
                "Teach academic lessons and various skills to students in public and private high schools. Prepare students for college or future careers.",
                "Bachelor's degree in Education or subject area. State teaching license/certification required for public schools.",
                ["Subject knowledge", "Classroom management", "Communication", "Patience", "Creativity", "Adaptability"],
                "$45,000 - $95,000+",
                "Average (8% growth projected through 2030)"
            )


class User:
    def __init__(self, id, username, email, password_hash):
        self.id = id
        self.username = username
        self.email = email
        self.password_hash = password_hash
    
    @classmethod
    def create(cls, username, email, password_hash):
        global _user_id_counter
        _user_id_counter += 1
        
        user = cls(
            id=_user_id_counter,
            username=username,
            email=email,
            password_hash=password_hash
        )
        
        _users.append(user)
        return user.id
    
    @classmethod
    def get_by_username(cls, username):
        for user in _users:
            if user.username == username:
                return user
        return None
    
    @classmethod
    def get_by_email(cls, email):
        for user in _users:
            if user.email == email:
                return user
        return None
    
    @classmethod
    def get_by_id(cls, id):
        for user in _users:
            if user.id == id:
                return user
        return None
