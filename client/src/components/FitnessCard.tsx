import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface FitnessData {
  steps: number;
  heartRate: number;
  timestamp: string;
}

const FitnessCard: React.FC = () => {
  const [data, setData] = useState<FitnessData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFitnessData = async () => {
      try {
        setLoading(true);
        const response = await axios.get<FitnessData>('/api/fitness-data');
        setData(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch fitness data');
        console.error('Error fetching fitness data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFitnessData();
    // Refresh data every 5 minutes
    const interval = setInterval(fetchFitnessData, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-red-200">
        <div className="text-red-600 flex items-center">
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const lastUpdate = new Date(data.timestamp).toLocaleTimeString();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="space-y-4">
        {/* Steps */}
        <div>
          <h3 className="text-sm font-medium text-gray-500">Daily Steps</h3>
          <p className="text-3xl font-bold text-gray-900">{data.steps.toLocaleString()}</p>
        </div>

        {/* Heart Rate */}
        <div>
          <h3 className="text-sm font-medium text-gray-500">Heart Rate</h3>
          <div className="flex items-center">
            <p className="text-3xl font-bold text-gray-900">{data.heartRate}</p>
            <span className="ml-2 text-sm text-gray-500">bpm</span>
          </div>
        </div>

        {/* Last Update */}
        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Last updated: {lastUpdate}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FitnessCard; 