import React from 'react';

interface MeditationVideo {
  id: string;
  title: string;
  description: string;
}

const meditationVideos: MeditationVideo[] = [
  {
    id: 'inpok4MKVLM',
    title: '5 Minute Meditation',
    description: 'A quick meditation to help you relax and center yourself.'
  },
  {
    id: '6F3CA_Hx8a0',
    title: '10 Minute Mindfulness Meditation',
    description: 'Practice mindfulness with this guided meditation.'
  },
  {
    id: '1YyFWm0kX8E',
    title: 'Body Scan Meditation',
    description: 'A relaxing body scan meditation to release tension.'
  }
];

const Meditation: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">Guided Meditation</h1>
      
      <div className="space-y-8">
        {meditationVideos.map((video) => (
          <div key={video.id} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{video.title}</h2>
            <p className="text-gray-600 mb-4">{video.description}</p>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-64 rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Tips for Meditation</h2>
        <ul className="space-y-2 text-gray-600">
          <li>• Find a quiet, comfortable place to sit or lie down</li>
          <li>• Close your eyes and focus on your breath</li>
          <li>• Don't worry about clearing your mind completely</li>
          <li>• Be patient with yourself - meditation is a practice</li>
          <li>• Try to meditate at the same time each day</li>
        </ul>
      </div>
    </div>
  );
};

export default Meditation; 