/**
 * GEO Visibility Map Component
 * Interactive visualization of brand presence across platforms and LLMs
 */

'use client';

import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface GEOMapProps {
  data: {
    platforms: Array<{
      name: string;
      type: string;
      visibility: number;
      exists: boolean;
    }>;
    llms: Array<{
      name: string;
      type: string;
      visibility: number;
      knowledge: number;
    }>;
    summary: {
      totalVisibility: number;
      socialStrength: number;
      llmStrength: number;
    };
  };
}

export default function GEOMap({ data }: GEOMapProps) {
  // Prepare data for radar chart
  const radarData = [
    ...data.platforms.map(p => ({
      platform: p.name,
      visibility: p.visibility,
      type: 'Social',
      fullMark: 100,
    })),
    ...data.llms.map(l => ({
      platform: l.name,
      visibility: l.knowledge,
      type: 'LLM',
      fullMark: 100,
    })),
  ];

  // Summary metrics
  const { totalVisibility, socialStrength, llmStrength } = data.summary;

  return (
    <div className="w-full space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">
            Overall Visibility
          </div>
          <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">
            {totalVisibility.toFixed(1)}%
          </div>
          <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
            Across all platforms
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-1">
            Social Media
          </div>
          <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
            {socialStrength.toFixed(1)}%
          </div>
          <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">
            {data.platforms.filter(p => p.exists).length} platforms active
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-sm font-medium text-green-600 dark:text-green-400 mb-1">
            LLM Recognition
          </div>
          <div className="text-3xl font-bold text-green-900 dark:text-green-100">
            {llmStrength.toFixed(1)}%
          </div>
          <div className="text-xs text-green-600 dark:text-green-400 mt-1">
            AI model visibility
          </div>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Brand Visibility Map
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis
              dataKey="platform"
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: '#6b7280' }}
            />
            <Radar
              name="Visibility Score"
              dataKey="visibility"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.6}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem',
                color: '#f9fafb'
              }}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Platform Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Social Platforms */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Social Media Presence
          </h3>
          <div className="space-y-3">
            {data.platforms.map((platform, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${platform.exists ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {platform.name}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${platform.visibility}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                    {platform.visibility.toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LLM Knowledge */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            LLM Knowledge Levels
          </h3>
          <div className="space-y-3">
            {data.llms.map((llm, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {llm.name}
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${llm.knowledge}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                    {llm.knowledge.toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
