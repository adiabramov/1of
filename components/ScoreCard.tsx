/**
 * Score Card Component
 * Displays GEO score with visual indicators
 */

'use client';

import React from 'react';

interface ScoreCardProps {
  score: {
    overall: number;
    social: number;
    llm: number;
    visibility: number;
    sentiment: number;
    engagement: number;
  };
}

export default function ScoreCard({ score }: ScoreCardProps) {
  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-green-600 dark:text-green-400';
    if (value >= 60) return 'text-blue-600 dark:text-blue-400';
    if (value >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  const getScoreGrade = (value: number) => {
    if (value >= 90) return 'A+';
    if (value >= 80) return 'A';
    if (value >= 70) return 'B';
    if (value >= 60) return 'C';
    if (value >= 50) return 'D';
    return 'F';
  };

  const getScoreBgColor = (value: number) => {
    if (value >= 80) return 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800';
    if (value >= 60) return 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800';
    if (value >= 40) return 'from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800';
    return 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800';
  };

  const getSentimentDisplay = (sentiment: number) => {
    if (sentiment > 0.5) return { label: 'Very Positive', color: 'text-green-600 dark:text-green-400', emoji: '😊' };
    if (sentiment > 0.2) return { label: 'Positive', color: 'text-blue-600 dark:text-blue-400', emoji: '🙂' };
    if (sentiment > -0.2) return { label: 'Neutral', color: 'text-gray-600 dark:text-gray-400', emoji: '😐' };
    if (sentiment > -0.5) return { label: 'Negative', color: 'text-orange-600 dark:text-orange-400', emoji: '😕' };
    return { label: 'Very Negative', color: 'text-red-600 dark:text-red-400', emoji: '😞' };
  };

  const sentiment = getSentimentDisplay(score.sentiment);

  return (
    <div className="space-y-6">
      {/* Overall Score - Hero */}
      <div className={`bg-gradient-to-br ${getScoreBgColor(score.overall)} p-8 rounded-xl border text-center`}>
        <div className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2 uppercase tracking-wide">
          Overall GEO Score
        </div>
        <div className={`text-7xl font-bold ${getScoreColor(score.overall)} mb-2`}>
          {score.overall}
        </div>
        <div className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-1">
          Grade: {getScoreGrade(score.overall)}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          out of 100
        </div>
      </div>

      {/* Detailed Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Social Score */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-3">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Social Media
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded ${score.social >= 60 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
              {getScoreGrade(score.social)}
            </div>
          </div>
          <div className={`text-4xl font-bold ${getScoreColor(score.social)} mb-2`}>
            {score.social}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${score.social >= 60 ? 'bg-green-500' : 'bg-gray-400'}`}
              style={{ width: `${score.social}%` }}
            />
          </div>
        </div>

        {/* LLM Score */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-3">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              LLM Recognition
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded ${score.llm >= 60 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
              {getScoreGrade(score.llm)}
            </div>
          </div>
          <div className={`text-4xl font-bold ${getScoreColor(score.llm)} mb-2`}>
            {score.llm}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${score.llm >= 60 ? 'bg-blue-500' : 'bg-gray-400'}`}
              style={{ width: `${score.llm}%` }}
            />
          </div>
        </div>

        {/* Visibility Score */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-3">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Visibility
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded ${score.visibility >= 60 ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
              {getScoreGrade(score.visibility)}
            </div>
          </div>
          <div className={`text-4xl font-bold ${getScoreColor(score.visibility)} mb-2`}>
            {score.visibility}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${score.visibility >= 60 ? 'bg-purple-500' : 'bg-gray-400'}`}
              style={{ width: `${score.visibility}%` }}
            />
          </div>
        </div>

        {/* Engagement Score */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start mb-3">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Engagement
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded ${score.engagement >= 60 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
              {getScoreGrade(score.engagement)}
            </div>
          </div>
          <div className={`text-4xl font-bold ${getScoreColor(score.engagement)} mb-2`}>
            {score.engagement}
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${score.engagement >= 60 ? 'bg-yellow-500' : 'bg-gray-400'}`}
              style={{ width: `${score.engagement}%` }}
            />
          </div>
        </div>

        {/* Sentiment Score */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 md:col-span-2">
          <div className="flex justify-between items-start mb-3">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Brand Sentiment
            </div>
            <div className="text-2xl">{sentiment.emoji}</div>
          </div>
          <div className={`text-4xl font-bold ${sentiment.color} mb-2`}>
            {sentiment.label}
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">Negative</span>
            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${score.sentiment > 0 ? 'bg-green-500' : score.sentiment < 0 ? 'bg-red-500' : 'bg-gray-500'}`}
                style={{
                  width: `${((score.sentiment + 1) / 2) * 100}%`,
                  marginLeft: score.sentiment < 0 ? 'auto' : '0'
                }}
              />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">Positive</span>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            Score: {score.sentiment.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
