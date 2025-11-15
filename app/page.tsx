/**
 * PersonaGEO - Main Application Page
 * Personal brand optimization using GEO (Generative Engine Optimization)
 */

'use client';

import React, { useState } from 'react';
import ScoreCard from '@/components/ScoreCard';
import GEOMap from '@/components/GEOMap';
import Recommendations from '@/components/Recommendations';
import OptimizationPrompts from '@/components/OptimizationPrompts';

export default function Home() {
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'map' | 'recommendations' | 'prompts'>('overview');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysisData(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fullName: fullName.trim() }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || result.message || 'Analysis failed');
      }

      setAnalysisData(result.data);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setAnalysisData(null);
    setError('');
    setActiveTab('overview');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">🎯</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  PersonaGEO
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Personal Brand Optimization via GEO
                </p>
              </div>
            </div>
            {analysisData && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
              >
                New Analysis
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!analysisData ? (
          // Landing / Input Section
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🚀</div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Optimize Your Personal Brand
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
                Discover how AI models and social platforms perceive you
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                Get your GEO score, visibility analysis, and actionable recommendations
              </p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleAnalyze} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
              <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Enter Your Full Name
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., John Doe"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                disabled={loading}
              />

              {error && (
                <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-6 px-6 py-4 rounded-lg font-semibold text-white transition-all ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing Your Brand...
                  </span>
                ) : (
                  'Analyze My Brand'
                )}
              </button>
            </form>

            {/* Features */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-3xl mb-3">🌐</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Multi-Platform Analysis</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Analyze your presence across GitHub, Reddit, LinkedIn, Twitter, Medium, and more
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-3xl mb-3">🤖</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">AI Recognition Testing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  See how Claude, GPT-4, Gemini, and other LLMs perceive and describe you
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-3xl mb-3">📈</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Actionable Insights</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get personalized recommendations and ready-to-use AI prompts
                </p>
              </div>
            </div>
          </div>
        ) : (
          // Results Section
          <div className="space-y-8">
            {/* Name & Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {analysisData.name}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Personal Brand Analysis Report
                  </p>
                </div>
                <div className="text-5xl">
                  {analysisData.score.overall >= 80 ? '🌟' :
                   analysisData.score.overall >= 60 ? '✨' :
                   analysisData.score.overall >= 40 ? '📈' : '🌱'}
                </div>
              </div>
              <div className="prose dark:prose-invert max-w-none">
                <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                  {analysisData.summary}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <div className="flex space-x-1 p-2">
                  {[
                    { id: 'overview', label: 'Score Overview', icon: '📊' },
                    { id: 'map', label: 'GEO Map', icon: '🗺️' },
                    { id: 'recommendations', label: 'Action Plan', icon: '🎯' },
                    { id: 'prompts', label: 'AI Prompts', icon: '✨' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-purple-600 text-white shadow-lg'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="mr-2">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-8">
                {activeTab === 'overview' && (
                  <ScoreCard score={analysisData.score} />
                )}

                {activeTab === 'map' && (
                  <GEOMap data={analysisData.geoMapData} />
                )}

                {activeTab === 'recommendations' && (
                  <Recommendations
                    recommendations={analysisData.recommendations}
                    strengths={analysisData.strengths}
                    weaknesses={analysisData.weaknesses}
                  />
                )}

                {activeTab === 'prompts' && (
                  <OptimizationPrompts prompts={analysisData.prompts} />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-16 py-8 bg-white/80 dark:bg-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>PersonaGEO - Optimize your personal brand with AI-powered insights</p>
          <p className="mt-2">Powered by OpenRouter • Multi-LLM Analysis • Real-time Social Data</p>
        </div>
      </footer>
    </div>
  );
}
