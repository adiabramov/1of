/**
 * Recommendations Component
 * Displays actionable brand optimization recommendations
 */

'use client';

import React, { useState } from 'react';

interface Recommendation {
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  actionSteps: string[];
  expectedImpact: string;
  timeframe: string;
}

interface RecommendationsProps {
  recommendations: Recommendation[];
  strengths: Array<{ area: string; score: number; description: string }>;
  weaknesses: Array<{ area: string; impact: string; description: string; fix: string }>;
}

export default function Recommendations({ recommendations, strengths, weaknesses }: RecommendationsProps) {
  const [expandedRec, setExpandedRec] = useState<number | null>(0);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300 dark:border-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 border-orange-300 dark:border-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-300 dark:border-yellow-800';
      case 'low':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300 dark:border-blue-800';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300 dark:border-gray-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚡';
      case 'medium':
        return '📌';
      case 'low':
        return '💡';
      default:
        return '•';
    }
  };

  return (
    <div className="space-y-6">
      {/* Strengths */}
      {strengths.length > 0 && (
        <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4 flex items-center">
            <span className="mr-2">✨</span>
            Your Brand Strengths
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {strengths.map((strength, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{strength.area}</h4>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">{strength.score}/100</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weaknesses */}
      {weaknesses.length > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100 mb-4 flex items-center">
            <span className="mr-2">🎯</span>
            Areas for Improvement
          </h3>
          <div className="space-y-3">
            {weaknesses.map((weakness, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{weakness.area}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    weakness.impact === 'critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    weakness.impact === 'high' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {weakness.impact} impact
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{weakness.description}</p>
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">How to fix:</p>
                  <p className="text-sm text-green-600 dark:text-green-400">{weakness.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Plan */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <span className="mr-2">🚀</span>
          Personalized Action Plan
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Follow these prioritized recommendations to optimize your personal brand and improve your GEO score.
        </p>

        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`border rounded-lg overflow-hidden transition-all ${
                expandedRec === index ? 'ring-2 ring-purple-500 dark:ring-purple-400' : ''
              } ${getPriorityColor(rec.priority)}`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedRec(expandedRec === index ? null : index)}
                className="w-full p-4 text-left hover:bg-white/50 dark:hover:bg-gray-900/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xl">{getPriorityIcon(rec.priority)}</span>
                      <span className="text-xs font-bold uppercase tracking-wide opacity-75">
                        {rec.category}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded border">
                        {rec.priority}
                      </span>
                    </div>
                    <h4 className="font-bold text-lg">{rec.title}</h4>
                    <p className="text-sm mt-1 opacity-90">{rec.description}</p>
                  </div>
                  <div className="ml-4">
                    <svg
                      className={`w-6 h-6 transition-transform ${expandedRec === index ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Expanded Content */}
              {expandedRec === index && (
                <div className="bg-white dark:bg-gray-800 p-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="space-y-4">
                    {/* Action Steps */}
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center">
                        <span className="mr-2">📋</span>
                        Action Steps
                      </h5>
                      <ul className="space-y-2">
                        {rec.actionSteps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                            <span className="mr-2 text-purple-600 dark:text-purple-400 font-bold">{stepIndex + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expected Impact & Timeframe */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 text-sm flex items-center">
                          <span className="mr-1">📈</span>
                          Expected Impact
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{rec.expectedImpact}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 text-sm flex items-center">
                          <span className="mr-1">⏱️</span>
                          Timeframe
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{rec.timeframe}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
