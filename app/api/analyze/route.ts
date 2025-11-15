/**
 * PersonaGEO Analysis API Route
 * Main endpoint for analyzing personal brands
 */

import { NextRequest, NextResponse } from 'next/server';
import { SocialScraper } from '@/lib/services/social-scraper';
import { LLMAnalyzer } from '@/lib/services/llm-analyzer';
import { GEOScorer } from '@/lib/services/geo-scorer';

export const maxDuration = 60; // 60 seconds timeout for analysis

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName } = body;

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length === 0) {
      return NextResponse.json(
        { error: 'Full name is required' },
        { status: 400 }
      );
    }

    const name = fullName.trim();

    // Initialize services
    const socialScraper = new SocialScraper();
    const openRouterKey = process.env.OPENROUTER_API_KEY || '';

    if (!openRouterKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured. Please add OPENROUTER_API_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    const llmAnalyzer = new LLMAnalyzer(openRouterKey);
    const geoScorer = new GEOScorer();

    // Step 1: Analyze social media presence
    console.log(`[PersonaGEO] Starting social analysis for: ${name}`);
    const socialData = await socialScraper.analyzeName(name);
    console.log(`[PersonaGEO] Social analysis complete. Found ${socialData.platformsFound} platforms.`);

    // Step 2: Analyze LLM perception
    console.log(`[PersonaGEO] Starting LLM analysis for: ${name}`);
    const llmData = await llmAnalyzer.analyzeBrand(name);
    console.log(`[PersonaGEO] LLM analysis complete. Average knowledge: ${llmData.averageKnowledge.toFixed(1)}%`);

    // Step 3: Generate comprehensive GEO analysis
    console.log(`[PersonaGEO] Generating GEO analysis and recommendations...`);
    const analysis = geoScorer.analyzePersonalBrand(name, socialData, llmData);
    console.log(`[PersonaGEO] Analysis complete. GEO Score: ${analysis.score.overall}/100`);

    // Return complete analysis
    return NextResponse.json({
      success: true,
      data: {
        name: analysis.name,
        score: analysis.score,
        strengths: analysis.strengths,
        weaknesses: analysis.weaknesses,
        recommendations: analysis.recommendations,
        prompts: analysis.prompts,
        geoMapData: analysis.geoMapData,
        summary: analysis.summary,
        socialData: {
          platforms: socialData.profiles,
          totalVisibility: socialData.totalVisibility,
          platformsFound: socialData.platformsFound,
        },
        llmData: {
          responses: llmData.responses,
          visibility: llmData.visibility,
          consensusKeywords: llmData.consensusKeywords,
          summary: llmData.summary,
        },
      },
      timestamp: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('[PersonaGEO] Analysis error:', error);

    return NextResponse.json(
      {
        error: 'Analysis failed',
        message: error.message || 'An unexpected error occurred',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    service: 'PersonaGEO API',
    version: '1.0.0',
    description: 'Personal brand optimization using GEO (Generative Engine Optimization)',
    endpoints: {
      analyze: {
        method: 'POST',
        path: '/api/analyze',
        body: { fullName: 'string' },
      },
    },
  });
}
