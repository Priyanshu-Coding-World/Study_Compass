from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField, SelectField, EmailField, HiddenField, DateField
from wtforms.validators import DataRequired, Email, URL, Length
import datetime

class ContactForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired(), Length(min=2, max=100)])
    email = EmailField('Email', validators=[DataRequired(), Email()])
    subject = StringField('Subject', validators=[DataRequired(), Length(min=2, max=200)])
    message = TextAreaField('Message', validators=[DataRequired(), Length(min=10, max=2000)])

class ResourceSubmissionForm(FlaskForm):
    title = StringField('Resource Title', validators=[DataRequired(), Length(min=2, max=200)])
    url = StringField('URL', validators=[DataRequired(), URL()])
    description = TextAreaField('Description', validators=[DataRequired(), Length(min=10, max=1000)])
    category = SelectField('Category', validators=[DataRequired()])
    level = SelectField('Level', validators=[DataRequired()])
    submitter_name = StringField('Your Name', validators=[DataRequired(), Length(min=2, max=100)])
    submitter_email = EmailField('Your Email', validators=[DataRequired(), Email()])

class ForumPostForm(FlaskForm):
    topic_id = HiddenField('Topic ID', validators=[DataRequired()])
    author = StringField('Your Username', validators=[DataRequired(), Length(min=2, max=50)])
    content = TextAreaField('Your Message', validators=[DataRequired(), Length(min=5, max=2000)])
    date = DateField('Date', default=datetime.datetime.now)

class SearchForm(FlaskForm):
    q = StringField('Search', validators=[DataRequired(), Length(min=2, max=100)])
