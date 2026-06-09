import React, { useState, useEffect } from 'react';

interface JournalEntry {
  id: number;
  content: string;
  date: string;
  prompt: string;
}

const prompts = [
  "What are three things you're grateful for today?",
  "Describe a challenge you faced and how you handled it.",
  "What's one positive thing about yourself that you want to focus on?",
  "Write about a moment that made you smile today.",
  "What's something you'd like to let go of?",
  "Describe a small victory you had today.",
  "What's one thing you're looking forward to tomorrow?"
];

const Journal: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [content, setContent] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState(prompts[0]);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/journal');
      const data = await response.json();
      setEntries(data);
    } catch (error) {
      console.error('Error fetching journal entries:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/journal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          prompt: selectedPrompt,
        }),
      });
      if (response.ok) {
        setContent('');
        fetchEntries();
      }
    } catch (error) {
      console.error('Error saving journal entry:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">CBT Journal</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">New Entry</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Today's Prompt</label>
              <select
                value={selectedPrompt}
                onChange={(e) => setSelectedPrompt(e.target.value)}
                className="w-full p-2 border rounded"
              >
                {prompts.map((prompt, index) => (
                  <option key={index} value={prompt}>
                    {prompt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Your Response</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-2 border rounded"
                rows={6}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Save Entry
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Previous Entries</h2>
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="border-b pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-500">
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="font-medium mb-2">{entry.prompt}</p>
                <p className="text-gray-600">{entry.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal; 