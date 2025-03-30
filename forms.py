from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField, SelectField, SubmitField, EmailField, PasswordField, URLField
from wtforms.validators import DataRequired, Email, Length, URL, Optional

class ContactForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired(), Length(min=2, max=100)])
    email = EmailField('Email', validators=[DataRequired(), Email(), Length(max=100)])
    subject = StringField('Subject', validators=[DataRequired(), Length(min=2, max=100)])
    message = TextAreaField('Message', validators=[DataRequired(), Length(min=10, max=2000)])
    submit = SubmitField('Send Message')

class ResourceSubmissionForm(FlaskForm):
    title = StringField('Resource Title', validators=[DataRequired(), Length(min=2, max=150)])
    description = TextAreaField('Description', validators=[DataRequired(), Length(min=10, max=2000)])
    url = URLField('URL', validators=[DataRequired(), URL()])
    category = SelectField('Category', validators=[DataRequired()])
    level = SelectField('Level', validators=[DataRequired()])
    author = StringField('Your Name', validators=[DataRequired(), Length(min=2, max=100)])
    submit = SubmitField('Submit Resource')

class ForumTopicForm(FlaskForm):
    title = StringField('Topic Title', validators=[DataRequired(), Length(min=5, max=150)])
    content = TextAreaField('Content', validators=[DataRequired(), Length(min=10, max=5000)])
    author = StringField('Your Name', validators=[DataRequired(), Length(min=2, max=100)])
    submit = SubmitField('Create Topic')

class ForumPostForm(FlaskForm):
    content = TextAreaField('Your Reply', validators=[DataRequired(), Length(min=5, max=5000)])
    author = StringField('Your Name', validators=[DataRequired(), Length(min=2, max=100)])
    submit = SubmitField('Post Reply')

class SearchForm(FlaskForm):
    query = StringField('Search', validators=[DataRequired(), Length(min=2, max=100)])
    submit = SubmitField('Search')

class LoginForm(FlaskForm):
    username = StringField('Username', validators=[DataRequired(), Length(min=3, max=50)])
    password = PasswordField('Password', validators=[DataRequired(), Length(min=6)])
    submit = SubmitField('Log In')

class RegisterForm(FlaskForm):
    username = StringField('Username', validators=[DataRequired(), Length(min=3, max=50)])
    email = EmailField('Email', validators=[DataRequired(), Email(), Length(max=100)])
    password = PasswordField('Password', validators=[DataRequired(), Length(min=6)])
    confirm_password = PasswordField('Confirm Password', validators=[DataRequired()])
    submit = SubmitField('Register')

class CareerQuizForm(FlaskForm):
    interest_area = SelectField('What field interests you most?', 
                                choices=[
                                    ('technology', 'Technology & Computing'),
                                    ('healthcare', 'Healthcare & Medicine'),
                                    ('business', 'Business & Finance'),
                                    ('arts', 'Arts & Humanities'),
                                    ('science', 'Science & Research'),
                                    ('education', 'Education & Teaching'),
                                    ('trades', 'Skilled Trades')
                                ])
    
    work_environment = SelectField('What type of work environment do you prefer?',
                                  choices=[
                                      ('office', 'Traditional Office Setting'),
                                      ('remote', 'Remote/Work from Home'),
                                      ('outdoors', 'Outdoors/Field Work'),
                                      ('laboratory', 'Laboratory/Research Setting'),
                                      ('classroom', 'Classroom/Educational Setting'),
                                      ('varied', 'Varied/Multiple Settings')
                                  ])
    
    work_style = SelectField('How do you prefer to work?',
                            choices=[
                                ('team', 'Collaboratively in teams'),
                                ('independent', 'Independently with minimal supervision'),
                                ('mix', 'A mix of teamwork and independent work'),
                                ('leadership', 'In leadership positions guiding others')
                            ])
    
    education_willingness = SelectField('What level of education are you willing to pursue?',
                                      choices=[
                                          ('high_school', 'High School Diploma or GED'),
                                          ('associate', 'Associate Degree (2 years)'),
                                          ('bachelor', 'Bachelor\'s Degree (4 years)'),
                                          ('master', 'Master\'s Degree (additional 1-2 years)'),
                                          ('doctoral', 'Doctoral Degree (additional 3+ years)')
                                      ])
    
    skills_strengths = SelectField('What skills or strengths do you possess?',
                                 choices=[
                                     ('technical', 'Technical/Analytical Skills'),
                                     ('creative', 'Creative/Artistic Abilities'),
                                     ('people', 'People/Communication Skills'),
                                     ('problem_solving', 'Problem-Solving Abilities'),
                                     ('organization', 'Organizational/Management Skills'),
                                     ('physical', 'Physical/Manual Dexterity')
                                 ])
    
    submit = SubmitField('Get Career Recommendations')
