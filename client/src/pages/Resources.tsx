import React from 'react';

interface Resource {
  title: string;
  description: string;
  link?: string;
}

const resources: Resource[] = [
  {
    title: "Understanding Anxiety",
    description: "Learn about common anxiety symptoms and coping strategies.",
    link: "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders"
  },
  {
    title: "Stress Management Techniques",
    description: "Practical tips for managing stress in daily life."
  },
  {
    title: "Mindfulness Exercises",
    description: "Simple mindfulness practices you can do anywhere."
  },
  {
    title: "Sleep Hygiene Tips",
    description: "Improve your sleep quality with these evidence-based tips."
  },
  {
    title: "Building Resilience",
    description: "Strategies to build emotional resilience and cope with challenges."
  },
  {
    title: "Healthy Boundaries",
    description: "Learn how to set and maintain healthy boundaries in relationships."
  }
];

const Resources: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">Mental Health Resources</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((resource, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{resource.title}</h2>
            <p className="text-gray-600 mb-4">{resource.description}</p>
            {resource.link && (
              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800"
              >
                Learn More →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Emergency Resources</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-800">National Mental Health Helpline</h3>
            <p className="text-gray-600">Call: 1800-599-0019 (24/7)</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-800">Crisis Text Line</h3>
            <p className="text-gray-600">Text HOME to 741741</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-800">Emergency Services</h3>
            <p className="text-gray-600">Call: 112 (India)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources; 