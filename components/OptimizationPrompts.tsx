/**
 * Optimization Prompts Component
 * Ready-to-use prompts for AI-powered brand optimization
 */

'use client';

import React, { useState } from 'react';

interface OptimizationPrompt {
  platform: string;
  purpose: string;
  prompt: string;
  usage: string;
}

interface OptimizationPromptsProps {
  prompts: OptimizationPrompt[];
}

export default function OptimizationPrompts({ prompts }: OptimizationPromptsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('general')) return '🌐';
    if (platformLower.includes('content')) return '✍️';
    if (platformLower.includes('seo')) return '🔍';
    if (platformLower.includes('linkedin') || platformLower.includes('medium')) return '📝';
    if (platformLower.includes('social') || platformLower.includes('twitter')) return '💬';
    if (platformLower.includes('ai')) return '🤖';
    return '📌';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 flex items-center">
          <span className="mr-2">✨</span>
          AI Optimization Prompts
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Copy these expertly crafted prompts and use them with ChatGPT, Claude, or any AI assistant to optimize your personal brand.
          Each prompt is customized based on your current brand analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {prompts.map((promptItem, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-750 p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-2xl">{getPlatformIcon(promptItem.platform)}</span>
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wide">
                      {promptItem.platform}
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100">{promptItem.purpose}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{promptItem.usage}</p>
                </div>
              </div>
            </div>

            {/* Prompt Content */}
            <div className="p-4">
              <div className="relative">
                <pre className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-sm text-gray-800 dark:text-gray-200 overflow-x-auto whitespace-pre-wrap font-mono border border-gray-200 dark:border-gray-700">
                  {promptItem.prompt}
                </pre>
                <button
                  onClick={() => copyToClipboard(promptItem.prompt, index)}
                  className={`absolute top-2 right-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    copiedIndex === index
                      ? 'bg-green-500 text-white'
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  {copiedIndex === index ? '✓ Copied!' : '📋 Copy'}
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://chat.openai.com/?q=${encodeURIComponent(promptItem.prompt)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 bg-black hover:bg-gray-800 text-white rounded-lg font-medium transition-colors"
                >
                  Open in ChatGPT →
                </a>
                <a
                  href={`https://claude.ai/new?q=${encodeURIComponent(promptItem.prompt)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
                >
                  Open in Claude →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Usage Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
          <span className="mr-2">💡</span>
          Pro Tips for Using These Prompts
        </h4>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Use these prompts as starting points - customize them with your specific details</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Run these prompts regularly (monthly or quarterly) to track your brand evolution</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Combine multiple prompts for comprehensive brand optimization strategies</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Save the AI-generated responses and implement the best suggestions</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Re-run your PersonaGEO analysis after implementing changes to measure impact</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
