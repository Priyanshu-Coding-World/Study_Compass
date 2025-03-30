# In-memory data storage for the application

# Resource data
resources_data = [
    {
        'id': 1,
        'title': 'Introduction to Calculus',
        'url': 'https://ocw.mit.edu/courses/mathematics/18-01-single-variable-calculus-fall-2006/',
        'description': 'A comprehensive introduction to single variable calculus.',
        'category': 'Mathematics',
        'level': 'Undergraduate',
        'rating': 4.8,
        'submitted_date': '2023-01-15'
    },
    {
        'id': 2,
        'title': 'Fundamentals of Computer Science',
        'url': 'https://www.edx.org/course/cs50s-introduction-to-computer-science',
        'description': 'Harvard\'s introduction to computer science and programming.',
        'category': 'Computer Science',
        'level': 'Beginner',
        'rating': 4.9,
        'submitted_date': '2023-02-20'
    },
    {
        'id': 3,
        'title': 'Organic Chemistry Principles',
        'url': 'https://ocw.mit.edu/courses/chemistry/5-12-organic-chemistry-i-spring-2005/',
        'description': 'Essential knowledge and principles of organic chemistry.',
        'category': 'Chemistry',
        'level': 'Undergraduate',
        'rating': 4.6,
        'submitted_date': '2023-01-25'
    },
    {
        'id': 4,
        'title': 'Introduction to Psychology',
        'url': 'https://www.coursera.org/learn/introduction-psychology',
        'description': 'Foundational principles of human psychology and behavior.',
        'category': 'Psychology',
        'level': 'Beginner',
        'rating': 4.7,
        'submitted_date': '2023-03-10'
    },
    {
        'id': 5,
        'title': 'Principles of Microeconomics',
        'url': 'https://ocw.mit.edu/courses/economics/14-01-principles-of-microeconomics-fall-2018/',
        'description': 'Basic principles of microeconomic theory and applications.',
        'category': 'Economics',
        'level': 'Undergraduate',
        'rating': 4.5,
        'submitted_date': '2023-02-05'
    },
    {
        'id': 6,
        'title': 'World History Survey',
        'url': 'https://www.khanacademy.org/humanities/world-history',
        'description': 'Comprehensive review of world history from ancient to modern times.',
        'category': 'History',
        'level': 'High School',
        'rating': 4.4,
        'submitted_date': '2023-03-15'
    },
    {
        'id': 7,
        'title': 'Advanced Data Structures',
        'url': 'https://ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-851-advanced-data-structures-spring-2012/',
        'description': 'Advanced techniques for designing and analyzing data structures.',
        'category': 'Computer Science',
        'level': 'Graduate',
        'rating': 4.9,
        'submitted_date': '2023-02-18'
    },
    {
        'id': 8,
        'title': 'Biology Fundamentals',
        'url': 'https://www.khanacademy.org/science/biology',
        'description': 'Essential concepts in biological sciences for beginners.',
        'category': 'Biology',
        'level': 'High School',
        'rating': 4.6,
        'submitted_date': '2023-01-20'
    }
]

# Forum data
forum_topics = [
    {
        'id': 1,
        'title': 'Tips for Effective Study Habits',
        'description': 'Share and discuss effective study techniques and habits.',
        'created_by': 'study_guru',
        'date_created': '2023-01-10',
        'post_count': 15
    },
    {
        'id': 2,
        'title': 'Computer Science Career Paths',
        'description': 'Discussion about different career paths in computer science.',
        'created_by': 'tech_enthusiast',
        'date_created': '2023-02-05',
        'post_count': 12
    },
    {
        'id': 3,
        'title': 'Graduate School Application Advice',
        'description': 'Tips and advice for applying to graduate programs.',
        'created_by': 'future_scholar',
        'date_created': '2023-01-25',
        'post_count': 8
    },
    {
        'id': 4,
        'title': 'Online Learning Resources',
        'description': 'Share your favorite online platforms and resources for learning.',
        'created_by': 'digital_learner',
        'date_created': '2023-03-01',
        'post_count': 10
    },
    {
        'id': 5,
        'title': 'Balancing Work and Studies',
        'description': 'How to effectively balance work responsibilities with academic pursuits.',
        'created_by': 'busy_student',
        'date_created': '2023-02-15',
        'post_count': 14
    }
]

forum_posts = [
    {
        'id': 1,
        'topic_id': 1,
        'author': 'study_guru',
        'content': 'I find the Pomodoro technique (25 minutes focused study, 5 minute break) really helps me stay productive. What study techniques work best for you?',
        'date': '2023-01-10 14:30:00'
    },
    {
        'id': 2,
        'topic_id': 1,
        'author': 'night_owl',
        'content': 'I\'m most productive late at night when everything is quiet. I like to create detailed study guides summarizing key concepts.',
        'date': '2023-01-10 15:45:00'
    },
    {
        'id': 3,
        'topic_id': 1,
        'author': 'early_bird',
        'content': 'Morning study sessions work best for me! I use active recall by testing myself frequently rather than passive re-reading.',
        'date': '2023-01-11 08:20:00'
    },
    {
        'id': 4,
        'topic_id': 2,
        'author': 'tech_enthusiast',
        'content': 'There are so many paths in CS! Software engineering, data science, cybersecurity, AI research... Which areas are you all interested in?',
        'date': '2023-02-05 10:15:00'
    },
    {
        'id': 5,
        'topic_id': 2,
        'author': 'data_nerd',
        'content': 'I\'m focusing on data science and machine learning. The job market seems strong and the work is fascinating!',
        'date': '2023-02-05 11:30:00'
    }
]

# Users data (for forum and resource submissions)
users = [
    {
        'id': 1,
        'username': 'study_guru',
        'email': 'study_guru@example.com'
    },
    {
        'id': 2,
        'username': 'tech_enthusiast',
        'email': 'tech_enthusiast@example.com'
    },
    {
        'id': 3,
        'username': 'future_scholar',
        'email': 'future_scholar@example.com'
    },
    {
        'id': 4,
        'username': 'digital_learner',
        'email': 'digital_learner@example.com'
    },
    {
        'id': 5,
        'username': 'busy_student',
        'email': 'busy_student@example.com'
    }
]

# Career data
career_paths = [
    {
        'id': 1,
        'title': 'Software Engineering',
        'description': 'Design, develop, and maintain software systems and applications.',
        'education': 'Bachelor\'s degree in Computer Science or related field',
        'skills': ['Programming', 'Problem-solving', 'Software design', 'Testing'],
        'outlook': 'Strong growth projected with 22% increase in jobs through 2029.'
    },
    {
        'id': 2,
        'title': 'Data Science',
        'description': 'Analyze and interpret complex data to help organizations make better decisions.',
        'education': 'Master\'s degree in Data Science, Statistics, or related field',
        'skills': ['Programming', 'Statistics', 'Machine learning', 'Data visualization'],
        'outlook': 'Very rapid growth with 31% increase in jobs through 2029.'
    },
    {
        'id': 3,
        'title': 'Healthcare Administration',
        'description': 'Plan, direct, and coordinate medical and health services.',
        'education': 'Bachelor\'s degree in Healthcare Administration or related field',
        'skills': ['Leadership', 'Communication', 'Healthcare regulations', 'Operations management'],
        'outlook': 'Faster than average growth with 32% increase in jobs through 2029.'
    },
    {
        'id': 4,
        'title': 'Financial Analyst',
        'description': 'Evaluate investment opportunities and provide financial guidance.',
        'education': 'Bachelor\'s degree in Finance, Economics, or related field',
        'skills': ['Financial modeling', 'Research', 'Analytical thinking', 'Communication'],
        'outlook': 'Steady growth with 5% increase in jobs through 2029.'
    },
    {
        'id': 5,
        'title': 'Digital Marketing Specialist',
        'description': 'Create and implement effective digital marketing strategies.',
        'education': 'Bachelor\'s degree in Marketing, Communications, or related field',
        'skills': ['Social media', 'SEO', 'Content creation', 'Analytics'],
        'outlook': 'Growing rapidly with 8% increase in jobs through 2029.'
    }
]

career_jobs = [
    {
        'id': 1,
        'title': 'Software Developer',
        'company': 'Tech Innovations Inc.',
        'location': 'San Francisco, CA',
        'salary_range': '$90,000 - $130,000',
        'description': 'Develop and maintain software applications using modern technologies.',
        'requirements': 'Bachelor\'s in Computer Science, 2+ years experience with JavaScript and Python',
        'category': 'Technology'
    },
    {
        'id': 2,
        'title': 'Data Analyst',
        'company': 'DataInsights LLC',
        'location': 'Boston, MA',
        'salary_range': '$70,000 - $95,000',
        'description': 'Analyze and interpret complex data sets to inform business decisions.',
        'requirements': 'Bachelor\'s in Statistics or related field, experience with SQL and Python',
        'category': 'Data Science'
    },
    {
        'id': 3,
        'title': 'Marketing Coordinator',
        'company': 'BrandBuild Media',
        'location': 'Chicago, IL',
        'salary_range': '$50,000 - $65,000',
        'description': 'Assist in planning and executing marketing campaigns across channels.',
        'requirements': 'Bachelor\'s in Marketing or Communications, social media experience',
        'category': 'Marketing'
    },
    {
        'id': 4,
        'title': 'Financial Analyst',
        'company': 'Global Financial Partners',
        'location': 'New York, NY',
        'salary_range': '$75,000 - $100,000',
        'description': 'Prepare financial reports and analyze market trends to guide investment decisions.',
        'requirements': 'Bachelor\'s in Finance or Economics, Excel proficiency',
        'category': 'Finance'
    },
    {
        'id': 5,
        'title': 'Nurse Practitioner',
        'company': 'Community Health Center',
        'location': 'Denver, CO',
        'salary_range': '$95,000 - $120,000',
        'description': 'Provide primary care services to patients of all ages.',
        'requirements': 'Master\'s in Nursing, NP licensure, 2+ years experience',
        'category': 'Healthcare'
    },
    {
        'id': 6,
        'title': 'UX Designer',
        'company': 'User First Design',
        'location': 'Seattle, WA',
        'salary_range': '$85,000 - $115,000',
        'description': 'Create user-centered designs for digital products and services.',
        'requirements': 'Bachelor\'s in Design or HCI, portfolio of UX work, Figma experience',
        'category': 'Technology'
    }
]

career_quiz_questions = [
    {
        'id': 1,
        'question': 'What environment do you prefer working in?',
        'options': [
            'An office with collaborative teams',
            'A creative studio or workshop',
            'Outdoors or in varied locations',
            'A structured organization with clear processes',
            'A flexible environment where I can work independently'
        ]
    },
    {
        'id': 2,
        'question': 'Which activities do you enjoy most?',
        'options': [
            'Solving complex problems or puzzles',
            'Creating or designing things',
            'Helping or teaching others',
            'Organizing and planning projects',
            'Analyzing data and finding patterns'
        ]
    },
    {
        'id': 3,
        'question': 'What subjects did you enjoy most in school?',
        'options': [
            'Mathematics and Sciences',
            'Arts and Design',
            'Humanities and Languages',
            'Business and Economics',
            'Computer Science and Technology'
        ]
    },
    {
        'id': 4,
        'question': 'How do you prefer to work on projects?',
        'options': [
            'Individually with full control',
            'Leading a team of people',
            'As part of a collaborative team',
            'Following clear instructions and procedures',
            'Flexibly adapting to changing priorities'
        ]
    },
    {
        'id': 5,
        'question': 'What values are most important to you in a career?',
        'options': [
            'Financial security and stability',
            'Making a positive impact on society',
            'Innovation and creativity',
            'Leadership and advancement opportunities',
            'Work-life balance and flexibility'
        ]
    }
]
