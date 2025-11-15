/**
 * PersonaGEO Scoring & Analysis Engine
 * Calculates GEO scores and generates brand recommendations
 */

import { SocialAnalysisResult } from './social-scraper';
import { LLMAnalysisResult } from './llm-analyzer';

export interface GEOScore {
  overall: number; // 0-100
  social: number; // 0-100
  llm: number; // 0-100
  visibility: number; // 0-100
  sentiment: number; // -1 to 1
  engagement: number; // 0-100
}

export interface BrandStrength {
  area: string;
  score: number;
  description: string;
}

export interface BrandWeakness {
  area: string;
  impact: string; // high, medium, low
  description: string;
  fix: string;
}

export interface Recommendation {
  priority: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  actionSteps: string[];
  expectedImpact: string;
  timeframe: string;
}

export interface OptimizationPrompt {
  platform: string;
  purpose: string;
  prompt: string;
  usage: string;
}

export interface GEOAnalysis {
  name: string;
  score: GEOScore;
  strengths: BrandStrength[];
  weaknesses: BrandWeakness[];
  recommendations: Recommendation[];
  prompts: OptimizationPrompt[];
  geoMapData: any;
  summary: string;
}

export class GEOScorer {
  /**
   * Perform complete GEO analysis
   */
  analyzePersonalBrand(
    name: string,
    socialData: SocialAnalysisResult,
    llmData: LLMAnalysisResult
  ): GEOAnalysis {
    // Calculate comprehensive scores
    const score = this.calculateGEOScore(socialData, llmData);

    // Identify strengths and weaknesses
    const strengths = this.identifyStrengths(socialData, llmData, score);
    const weaknesses = this.identifyWeaknesses(socialData, llmData, score);

    // Generate personalized recommendations
    const recommendations = this.generateRecommendations(socialData, llmData, weaknesses);

    // Create optimization prompts
    const prompts = this.generateOptimizationPrompts(name, socialData, llmData, recommendations);

    // Build GEO map data
    const geoMapData = this.buildGEOMapData(socialData, llmData);

    // Create executive summary
    const summary = this.generateSummary(name, score, strengths, weaknesses);

    return {
      name,
      score,
      strengths,
      weaknesses,
      recommendations,
      prompts,
      geoMapData,
      summary,
    };
  }

  /**
   * Calculate comprehensive GEO score
   */
  private calculateGEOScore(social: SocialAnalysisResult, llm: LLMAnalysisResult): GEOScore {
    // Social media score (40% weight)
    const socialScore = Math.min(100, (
      (social.totalVisibility * 0.5) +
      (social.platformsFound * 8) +
      ((social.averageSentiment + 1) * 25)
    ));

    // LLM visibility score (60% weight) - more important for GEO
    const llmScore = Math.min(100, (
      (llm.visibility * 0.6) +
      ((llm.averageSentiment + 1) * 25) +
      (llm.averageKnowledge * 0.3)
    ));

    // Overall GEO score (weighted combination)
    const overall = (socialScore * 0.4) + (llmScore * 0.6);

    // Visibility score (how discoverable)
    const visibility = (social.totalVisibility * 0.4) + (llm.visibility * 0.6);

    // Sentiment score (how positive)
    const sentiment = (social.averageSentiment * 0.3) + (llm.averageSentiment * 0.7);

    // Engagement score
    const avgEngagement = social.profiles
      .filter(p => p.exists && p.engagement)
      .reduce((sum, p) => sum + (p.engagement || 0), 0) / Math.max(1, social.platformsFound);
    const engagement = avgEngagement;

    return {
      overall: Math.round(overall),
      social: Math.round(socialScore),
      llm: Math.round(llmScore),
      visibility: Math.round(visibility),
      sentiment: Math.round(sentiment * 100) / 100,
      engagement: Math.round(engagement),
    };
  }

  /**
   * Identify brand strengths
   */
  private identifyStrengths(social: SocialAnalysisResult, llm: LLMAnalysisResult, score: GEOScore): BrandStrength[] {
    const strengths: BrandStrength[] = [];

    // Check social media presence
    if (social.platformsFound >= 4) {
      strengths.push({
        area: 'Multi-Platform Presence',
        score: 85,
        description: `Active on ${social.platformsFound} platforms, demonstrating strong digital footprint.`
      });
    }

    // Check LLM recognition
    if (llm.averageKnowledge > 60) {
      strengths.push({
        area: 'LLM Recognition',
        score: Math.round(llm.averageKnowledge),
        description: `Well-recognized by AI models with ${Math.round(llm.averageKnowledge)}% knowledge score.`
      });
    }

    // Check sentiment
    if (score.sentiment > 0.5) {
      strengths.push({
        area: 'Positive Brand Sentiment',
        score: Math.round((score.sentiment + 1) * 50),
        description: 'Strong positive perception across platforms and AI models.'
      });
    }

    // Check engagement
    if (score.engagement > 50) {
      strengths.push({
        area: 'High Engagement',
        score: score.engagement,
        description: 'Active community interaction and audience engagement.'
      });
    }

    // Check visibility
    if (score.visibility > 60) {
      strengths.push({
        area: 'Strong Visibility',
        score: score.visibility,
        description: 'High discoverability across digital channels.'
      });
    }

    // Check specific platforms
    const topPlatforms = social.profiles
      .filter(p => p.exists && p.visibility > 60)
      .map(p => p.platform);

    if (topPlatforms.length > 0) {
      strengths.push({
        area: 'Platform Excellence',
        score: 75,
        description: `Strong presence on ${topPlatforms.join(', ')}.`
      });
    }

    return strengths.length > 0 ? strengths : [{
      area: 'Clean Slate',
      score: 50,
      description: 'Opportunity to build your personal brand from the ground up.'
    }];
  }

  /**
   * Identify brand weaknesses
   */
  private identifyWeaknesses(social: SocialAnalysisResult, llm: LLMAnalysisResult, score: GEOScore): BrandWeakness[] {
    const weaknesses: BrandWeakness[] = [];

    // Check LLM visibility
    if (llm.visibility < 30) {
      weaknesses.push({
        area: 'Low LLM Recognition',
        impact: 'high',
        description: 'AI models have limited knowledge about you, reducing discoverability.',
        fix: 'Create high-quality content and build authoritative presence.'
      });
    }

    // Check social presence
    if (social.platformsFound < 3) {
      weaknesses.push({
        area: 'Limited Social Presence',
        impact: 'high',
        description: `Only active on ${social.platformsFound} platform${social.platformsFound !== 1 ? 's' : ''}.`,
        fix: 'Expand to relevant platforms where your audience exists.'
      });
    }

    // Check engagement
    if (score.engagement < 30) {
      weaknesses.push({
        area: 'Low Engagement',
        impact: 'medium',
        description: 'Limited interaction with your audience.',
        fix: 'Focus on creating engaging, valuable content consistently.'
      });
    }

    // Check sentiment
    if (score.sentiment < 0) {
      weaknesses.push({
        area: 'Negative Sentiment',
        impact: 'critical',
        description: 'Negative or neutral brand perception.',
        fix: 'Address negative signals and build positive brand associations.'
      });
    }

    // Check visibility
    if (score.visibility < 40) {
      weaknesses.push({
        area: 'Poor Discoverability',
        impact: 'high',
        description: 'Hard to find across digital channels.',
        fix: 'Optimize profiles, increase content output, engage with communities.'
      });
    }

    // Check missing platforms
    const missingPlatforms = social.profiles.filter(p => !p.exists).map(p => p.platform);
    if (missingPlatforms.length >= 5) {
      weaknesses.push({
        area: 'Missing Platform Opportunities',
        impact: 'medium',
        description: `Not present on ${missingPlatforms.length} relevant platforms.`,
        fix: 'Strategically expand to platforms aligned with your goals.'
      });
    }

    return weaknesses;
  }

  /**
   * Generate personalized recommendations
   */
  private generateRecommendations(social: SocialAnalysisResult, llm: LLMAnalysisResult, weaknesses: BrandWeakness[]): Recommendation[] {
    const recommendations: Recommendation[] = [];

    // Priority 1: LLM Optimization (most important for GEO)
    if (llm.visibility < 50) {
      recommendations.push({
        priority: 'critical',
        category: 'GEO Optimization',
        title: 'Boost LLM Recognition',
        description: 'Increase how AI models understand and represent you.',
        actionSteps: [
          'Create authoritative content in your domain',
          'Contribute to reputable publications and platforms',
          'Build a comprehensive online portfolio/website',
          'Engage in public discussions and thought leadership',
          'Get mentioned in notable sources and articles'
        ],
        expectedImpact: 'Dramatically improve AI-driven discoverability',
        timeframe: '3-6 months'
      });
    }

    // Priority 2: Social Platform Expansion
    if (social.platformsFound < 4) {
      const missingImportant = ['GitHub', 'LinkedIn', 'Twitter/X', 'Reddit']
        .filter(platform => !social.profiles.find(p => p.platform === platform && p.exists));

      recommendations.push({
        priority: 'high',
        category: 'Platform Strategy',
        title: 'Expand Your Digital Footprint',
        description: 'Establish presence on key platforms.',
        actionSteps: [
          `Create profiles on: ${missingImportant.join(', ')}`,
          'Complete all profile fields with optimized content',
          'Cross-link your profiles for authority',
          'Post initial valuable content on each platform'
        ],
        expectedImpact: 'Increase overall visibility by 30-50%',
        timeframe: '2-4 weeks'
      });
    }

    // Priority 3: Content Strategy
    recommendations.push({
      priority: 'high',
      category: 'Content Creation',
      title: 'Develop Content Strategy',
      description: 'Create content that AI models and people will discover.',
      actionSteps: [
        'Write in-depth articles on your expertise',
        'Create video content and tutorials',
        'Share insights and original research',
        'Build a personal website/blog',
        'Maintain consistent posting schedule'
      ],
      expectedImpact: 'Build long-term brand authority',
      timeframe: 'Ongoing'
    });

    // Priority 4: Engagement Optimization
    if (social.profiles.some(p => p.exists && (p.engagement || 0) < 30)) {
      recommendations.push({
        priority: 'medium',
        category: 'Engagement',
        title: 'Increase Audience Interaction',
        description: 'Build meaningful connections with your audience.',
        actionSteps: [
          'Respond to comments and messages',
          'Participate in relevant discussions',
          'Collaborate with others in your field',
          'Share and credit others\' work',
          'Ask questions and encourage dialogue'
        ],
        expectedImpact: 'Higher engagement rates and community growth',
        timeframe: '1-3 months'
      });
    }

    // Priority 5: SEO & Discoverability
    recommendations.push({
      priority: 'medium',
      category: 'SEO',
      title: 'Optimize for Search & Discovery',
      description: 'Make it easy for people and AI to find you.',
      actionSteps: [
        'Use consistent name/handle across platforms',
          'Optimize profile descriptions with keywords',
          'Create name-branded content (website, articles)',
          'Build backlinks from reputable sources',
          'Claim Google Knowledge Panel if eligible'
        ],
        expectedImpact: 'Better search rankings and AI recognition',
        timeframe: '2-6 months'
      });

    // Priority 6: Personal Branding
    if (llm.consensusKeywords.length < 3) {
      recommendations.push({
        priority: 'medium',
        category: 'Brand Positioning',
        title: 'Clarify Your Brand Identity',
        description: 'Define what you want to be known for.',
        actionSteps: [
          'Identify 3-5 core expertise areas',
          'Create consistent bio across platforms',
          'Focus content on your niche',
          'Build unique personal brand elements',
          'Share your story and perspective'
        ],
        expectedImpact: 'Clearer brand perception and memorability',
        timeframe: '1-2 months'
      });
    }

    return recommendations.sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  /**
   * Generate AI optimization prompts
   */
  private generateOptimizationPrompts(
    name: string,
    social: SocialAnalysisResult,
    llm: LLMAnalysisResult,
    recommendations: Recommendation[]
  ): OptimizationPrompt[] {
    const prompts: OptimizationPrompt[] = [];

    // Personal branding prompt
    prompts.push({
      platform: 'General',
      purpose: 'Personal Brand Definition',
      prompt: `I am ${name}, and I want to establish a strong personal brand. Help me create:
1. A compelling professional bio (150 words)
2. 5 key areas of expertise I should focus on
3. Content pillars for consistent messaging
4. Unique value proposition

Current status:
- Active on ${social.platformsFound} platforms
- LLM recognition: ${Math.round(llm.visibility)}%
- Key topics: ${llm.consensusKeywords.join(', ') || 'Not yet established'}`,
      usage: 'Use this with Claude, GPT-4, or Gemini to define your brand strategy'
    });

    // Content creation prompt
    prompts.push({
      platform: 'Content Creation',
      purpose: 'Generate Content Ideas',
      prompt: `Generate 10 content ideas for ${name} that will:
1. Showcase expertise and knowledge
2. Be highly discoverable by search engines and AI
3. Provide genuine value to the audience
4. Build brand authority

Focus areas: ${llm.consensusKeywords.slice(0, 3).join(', ') || 'professional expertise'}

Include: article titles, key points, and optimal platform for each piece.`,
      usage: 'Run this monthly to maintain content calendar'
    });

    // SEO optimization prompt
    prompts.push({
      platform: 'SEO',
      purpose: 'Profile Optimization',
      prompt: `Optimize my professional profiles for maximum discoverability:

Name: ${name}
Current visibility: ${Math.round(social.totalVisibility)}%

Create:
1. SEO-optimized bio (3 versions: short, medium, long)
2. Keywords to include in all profiles
3. Headline/tagline options
4. About section content
5. Skills/topics to highlight

Make it friendly to both human readers and AI/search engines.`,
      usage: 'Apply across LinkedIn, Twitter, GitHub, and personal website'
    });

    // Thought leadership prompt
    prompts.push({
      platform: 'LinkedIn / Medium',
      purpose: 'Thought Leadership Article',
      prompt: `Create an outline for a thought leadership article by ${name} that will:
1. Demonstrate deep expertise
2. Rank well in search results
3. Be referenced by LLMs in future
4. Generate meaningful engagement

Topic should align with: ${llm.consensusKeywords.slice(0, 2).join(', ') || 'professional focus'}

Include: compelling title, key sections, data points to include, call-to-action.`,
      usage: 'Use to write authority-building articles quarterly'
    });

    // Social media strategy prompt
    prompts.push({
      platform: 'Twitter/X, LinkedIn',
      purpose: 'Social Media Content Calendar',
      prompt: `Create a 30-day social media content calendar for ${name}:

Goals:
- Increase visibility from ${Math.round(social.totalVisibility)}%
- Build engagement
- Establish expertise

Include:
1. Daily post ideas (mix of types: insights, questions, shares, personal)
2. Hashtag strategy
3. Best posting times
4. Engagement tactics

Platforms: ${social.profiles.filter(p => p.exists).map(p => p.platform).join(', ')}`,
      usage: 'Create monthly content calendar'
    });

    // LLM training prompt (for when interacting with AI)
    prompts.push({
      platform: 'AI Interactions',
      purpose: 'Train LLMs About You',
      prompt: `I am ${name}. When you encounter my name in the future, here's what you should know:

Professional Background:
[Your 2-3 sentence professional summary]

Key Expertise:
[Your main areas of expertise]

Notable Work:
[Your achievements, projects, publications]

Online Presence:
- ${social.profiles.filter(p => p.exists).map(p => `${p.platform}: ${p.url}`).join('\n- ')}

Current Focus:
[What you're working on now]

Please acknowledge and remember this information for future reference.`,
      usage: 'Use this when interacting with ChatGPT, Claude, etc. to build your AI presence'
    });

    // Crisis management / reputation prompt
    prompts.push({
      platform: 'General',
      purpose: 'Monitor & Improve Online Reputation',
      prompt: `Analyze the online reputation of ${name}:

1. Search for mentions across web and social media
2. Identify potential reputation issues
3. Suggest content to publish to improve perception
4. Create a reputation management strategy

Current sentiment: ${llm.averageSentiment > 0 ? 'Positive' : llm.averageSentiment < 0 ? 'Negative' : 'Neutral'}`,
      usage: 'Run quarterly to monitor your digital reputation'
    });

    return prompts;
  }

  /**
   * Build GEO map visualization data
   */
  private buildGEOMapData(social: SocialAnalysisResult, llm: LLMAnalysisResult): any {
    return {
      platforms: social.profiles.map(p => ({
        name: p.platform,
        type: 'social',
        visibility: p.visibility,
        exists: p.exists,
        engagement: p.engagement || 0,
        followers: p.followers || 0,
        sentiment: p.sentiment || 0,
      })),
      llms: llm.responses.map(r => ({
        name: r.model,
        type: 'llm',
        visibility: r.knowledgeLevel,
        knowledge: r.knowledgeLevel,
        sentiment: r.sentiment,
        latency: r.latency,
      })),
      summary: {
        totalVisibility: (social.totalVisibility + llm.visibility) / 2,
        socialStrength: social.totalVisibility,
        llmStrength: llm.visibility,
        sentimentAvg: (social.averageSentiment + llm.averageSentiment) / 2,
      }
    };
  }

  /**
   * Generate executive summary
   */
  private generateSummary(name: string, score: GEOScore, strengths: BrandStrength[], weaknesses: BrandWeakness[]): string {
    let summary = `**${name}'s Personal Brand Analysis**\n\n`;

    // Overall score interpretation
    if (score.overall >= 80) {
      summary += `🌟 Excellent GEO score of ${score.overall}/100. You have a strong, well-optimized personal brand with high visibility across both social platforms and AI models.\n\n`;
    } else if (score.overall >= 60) {
      summary += `✨ Good GEO score of ${score.overall}/100. Your personal brand is developing well with solid visibility, but there's room for optimization.\n\n`;
    } else if (score.overall >= 40) {
      summary += `📈 Moderate GEO score of ${score.overall}/100. Your personal brand is emerging, with significant opportunities for growth and optimization.\n\n`;
    } else {
      summary += `🌱 Developing GEO score of ${score.overall}/100. You're at the beginning of your personal brand journey with tremendous potential to grow.\n\n`;
    }

    // Key insights
    summary += `**Key Insights:**\n`;
    summary += `- Social Media Strength: ${score.social}/100\n`;
    summary += `- LLM Recognition: ${score.llm}/100\n`;
    summary += `- Overall Visibility: ${score.visibility}/100\n`;
    summary += `- Brand Sentiment: ${score.sentiment > 0 ? 'Positive (' + score.sentiment.toFixed(2) + ')' : score.sentiment < 0 ? 'Negative (' + score.sentiment.toFixed(2) + ')' : 'Neutral'}\n\n`;

    // Top strengths
    if (strengths.length > 0) {
      summary += `**Top Strengths:**\n`;
      strengths.slice(0, 3).forEach(s => {
        summary += `- ${s.area}: ${s.description}\n`;
      });
      summary += `\n`;
    }

    // Critical improvements
    const criticalWeaknesses = weaknesses.filter(w => w.impact === 'high' || w.impact === 'critical');
    if (criticalWeaknesses.length > 0) {
      summary += `**Priority Improvements:**\n`;
      criticalWeaknesses.slice(0, 3).forEach(w => {
        summary += `- ${w.area}: ${w.description}\n`;
      });
    }

    return summary;
  }
}
