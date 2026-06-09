import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface MoodLog {
  id: number;
  mood: string;
  date: string;
  notes: string;
}

const MoodTracker: React.FC = () => {
  const [mood, setMood] = useState('');
  const [notes, setNotes] = useState('');
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);

  useEffect(() => {
    fetchMoodLogs();
  }, []);

  const fetchMoodLogs = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/moods');
      const data = await response.json();
      setMoodLogs(data);
    } catch (error) {
      console.error('Error fetching mood logs:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/moods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood, notes }),
      });
      if (response.ok) {
        setMood('');
        setNotes('');
        fetchMoodLogs();
      }
    } catch (error) {
      console.error('Error logging mood:', error);
    }
  };

  const chartData = {
    labels: moodLogs.map(log => new Date(log.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Mood Rating',
        data: moodLogs.map(log => {
          const moodRatings: { [key: string]: number } = {
            'Very Happy': 5,
            'Happy': 4,
            'Neutral': 3,
            'Sad': 2,
            'Very Sad': 1
          };
          return moodRatings[log.mood] || 3;
        }),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">Mood Tracker</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Log Your Mood</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">How are you feeling?</label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Select a mood</option>
                <option value="Very Happy">Very Happy</option>
                <option value="Happy">Happy</option>
                <option value="Neutral">Neutral</option>
                <option value="Sad">Sad</option>
                <option value="Very Sad">Very Sad</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Notes (optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2 border rounded"
                rows={3}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Log Mood
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Mood History</h2>
          <div className="h-64">
            <Line data={chartData} options={{
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                y: {
                  beginAtZero: true,
                  max: 5,
                  ticks: {
                    stepSize: 1
                  }
                }
              }
            }} />
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Recent Mood Logs</h2>
        <div className="space-y-4">
          {moodLogs.map(log => (
            <div key={log.id} className="border-b pb-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">{log.mood}</span>
                <span className="text-gray-500">
                  {new Date(log.date).toLocaleDateString()}
                </span>
              </div>
              {log.notes && (
                <p className="text-gray-600 mt-1">{log.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker; 