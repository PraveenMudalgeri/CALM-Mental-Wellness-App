# CALM - Mental Wellness App

CALM (Caring, Assistance, Listening, Mindfulness) is a mental wellness web application designed to support young people in India dealing with stress, anxiety, and emotional challenges.

## Features

- **Mood Tracker**: Log and visualize your daily mood
- **Guided Meditation**: Access curated meditation videos
- **CBT Journal**: Practice cognitive behavioral therapy through journaling
- **Mental Health Resources**: Access helpful articles and emergency contacts
- **Check-ins & Reminders**: Set up daily wellness check-ins

## Tech Stack

- Frontend: React + TypeScript + Vite
- Backend: Flask (Python)
- Database: SQLite
- Styling: Tailwind CSS

## Setup Instructions

### Backend Setup

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Create and activate a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Run the Flask server:
   ```bash
   python app.py
   ```

### Frontend Setup

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
calm-app/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   ├── public/
│   └── package.json
└── server/          # Flask backend
    ├── app.py
    ├── requirements.txt
    └── calm.db
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Mental Health Helpline numbers and resources
- Meditation video creators
- Open source community
