from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Configure SQLite database
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///calm.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Models
class MoodLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    mood = db.Column(db.String(50), nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)
    notes = db.Column(db.Text)

class JournalEntry(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)
    prompt = db.Column(db.String(200))

# Create database tables
with app.app_context():
    db.create_all()

# Routes
@app.route('/api/moods', methods=['GET', 'POST'])
def handle_moods():
    if request.method == 'POST':
        data = request.json
        new_mood = MoodLog(mood=data['mood'], notes=data.get('notes', ''))
        db.session.add(new_mood)
        db.session.commit()
        return jsonify({'message': 'Mood logged successfully'}), 201
    
    moods = MoodLog.query.order_by(MoodLog.date.desc()).all()
    return jsonify([{
        'id': mood.id,
        'mood': mood.mood,
        'date': mood.date.isoformat(),
        'notes': mood.notes
    } for mood in moods])

@app.route('/api/journal', methods=['GET', 'POST'])
def handle_journal():
    if request.method == 'POST':
        data = request.json
        new_entry = JournalEntry(
            content=data['content'],
            prompt=data.get('prompt', '')
        )
        db.session.add(new_entry)
        db.session.commit()
        return jsonify({'message': 'Journal entry saved successfully'}), 201
    
    entries = JournalEntry.query.order_by(JournalEntry.date.desc()).all()
    return jsonify([{
        'id': entry.id,
        'content': entry.content,
        'date': entry.date.isoformat(),
        'prompt': entry.prompt
    } for entry in entries])

if __name__ == '__main__':
    app.run(debug=True) 