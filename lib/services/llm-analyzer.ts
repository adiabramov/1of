/**
 * PersonaGEO LLM Analysis Service
 * Tests how different LLMs perceive and describe a person
 * Uses OpenRouter for multi-model access
 */

import axios from 'axios';

export interface LLMResponse {
  model: string;
  response: string;
  sentiment: number; // -1 to 1
  keywords: string[];
  knowledgeLevel: number; // 0-100
  accuracy: number; // 0-100 (if verifiable)
  latency: number; // response time in ms
}

export interface LLMAnalysisResult {
  name: string;
  responses: LLMResponse[];
  averageSentiment: number;
  averageKnowledge: number;
  mostKnowledgeable: string; // model name
  consensusKeywords: string[];
  visibility: number; // 0-100 overall LLM visibility
  summary: string;
}

export class LLMAnalyzer {
  private apiKey: string;
  private baseUrl = 'https://openrouter.ai/api/v1/chat/completions';

  // Top LLMs for brand analysis
  private models = [
    { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', weight: 1.2 },
    { id: 'openai/gpt-4-turbo', name: 'GPT-4 Turbo', weight: 1.2 },
    { id: 'google/gemini-pro-1.5', name: 'Gemini Pro 1.5', weight: 1.1 },
    { id: 'meta-llama/llama-3.1-70b-instruct', name: 'Llama 3.1 70B', weight: 1.0 },
    { id: 'mistralai/mixtral-8x7b-instruct', name: 'Mixtral 8x7B', weight: 0.9 },
    { id: 'anthropic/claude-3-haiku', name: 'Claude 3 Haiku', weight: 0.8 },
  ];

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Analyze how LLMs perceive a person's brand
   */
  async analyzeBrand(fullName: string): Promise<LLMAnalysisResult> {
    console.log(`Starting LLM analysis for: ${fullName}`);

    // Run queries in parallel
    const responses = await Promise.all(
      this.models.map(model => this.queryModel(model, fullName))
    );

    const validResponses = responses.filter(r => r !== null) as LLMResponse[];

    // Calculate aggregate metrics
    const averageSentiment = this.calculateAverage(validResponses.map(r => r.sentiment));
    const averageKnowledge = this.calculateAverage(validResponses.map(r => r.knowledgeLevel));

    // Find most knowledgeable model
    const mostKnowledgeable = validResponses.reduce((prev, current) =>
      current.knowledgeLevel > prev.knowledgeLevel ? current : prev
    , validResponses[0]);

    // Extract consensus keywords
    const consensusKeywords = this.extractConsensusKeywords(validResponses);

    // Calculate overall visibility (how well-known across models)
    const visibility = this.calculateVisibilityScore(validResponses);

    // Generate summary
    const summary = this.generateSummary(fullName, validResponses, averageKnowledge, averageSentiment);

    return {
      name: fullName,
      responses: validResponses,
      averageSentiment,
      averageKnowledge,
      mostKnowledgeable: mostKnowledgeable?.model || 'Unknown',
      consensusKeywords,
      visibility,
      summary,
    };
  }

  /**
   * Query a single LLM model
   */
  private async queryModel(modelInfo: { id: string; name: string; weight: number }, fullName: string): Promise<LLMResponse | null> {
    const startTime = Date.now();

    try {
      // Construct the prompt for brand analysis
      const prompt = this.buildAnalysisPrompt(fullName);

      const response = await axios.post(
        this.baseUrl,
        {
          model: modelInfo.id,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 500,
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://personageo.app',
            'X-Title': 'PersonaGEO',
          },
          timeout: 30000,
        }
      );

      const latency = Date.now() - startTime;
      const content = response.data.choices[0]?.message?.content || '';

      // Analyze the response
      const sentiment = this.analyzeSentiment(content);
      const keywords = this.extractKeywords(content);
      const knowledgeLevel = this.assessKnowledgeLevel(content, fullName);
      const accuracy = this.estimateAccuracy(content);

      return {
        model: modelInfo.name,
        response: content,
        sentiment,
        keywords,
        knowledgeLevel,
        accuracy,
        latency,
      };
    } catch (error: any) {
      console.error(`Error querying ${modelInfo.name}:`, error.message);
      return null;
    }
  }

  /**
   * Build analysis prompt
   */
  private buildAnalysisPrompt(fullName: string): string {
    return `You are analyzing the personal brand and online presence of "${fullName}".

Please provide:
1. What you know about this person (if anything)
2. Their professional domain or expertise (if known)
3. Their notable achievements or contributions (if known)
4. Their online visibility and influence (estimate)
5. Key characteristics or traits associated with them

If you don't know this person, clearly state that. Be honest and factual.
Keep your response concise (under 200 words).`;
  }

  /**
   * Analyze sentiment of LLM response
   */
  private analyzeSentiment(text: string): number {
    const positive = ['excellent', 'outstanding', 'influential', 'expert', 'renowned', 'respected', 'innovative', 'leading', 'prominent', 'notable'];
    const negative = ['unknown', 'limited', 'minimal', 'don\'t know', 'not familiar', 'unclear', 'no information'];

    const lowerText = text.toLowerCase();
    let score = 0;

    positive.forEach(word => {
      if (lowerText.includes(word)) score += 0.1;
    });

    negative.forEach(word => {
      if (lowerText.includes(word)) score -= 0.15;
    });

    return Math.max(-1, Math.min(1, score));
  }

  /**
   * Extract keywords from response
   */
  private extractKeywords(text: string): string[] {
    const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'what', 'which', 'who', 'when', 'where', 'why', 'how']);

    const words = text.toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 3 && !commonWords.has(word));

    // Count frequency
    const frequency: { [key: string]: number } = {};
    words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    // Get top keywords
    return Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
  }

  /**
   * Assess how much the model knows about the person
   */
  private assessKnowledgeLevel(text: string, name: string): number {
    const lowerText = text.toLowerCase();

    // Check for indicators of knowledge
    if (lowerText.includes("don't know") || lowerText.includes("not familiar") || lowerText.includes("no information")) {
      return 0;
    }

    if (lowerText.includes("limited information") || lowerText.includes("minimal data")) {
      return 20;
    }

    // Count specific facts or achievements
    const factIndicators = text.split(/[.!?]/).length;
    const wordCount = text.split(/\s+/).length;

    let score = Math.min(100, (factIndicators * 10) + (wordCount / 5));

    return score;
  }

  /**
   * Estimate accuracy (basic heuristic)
   */
  private estimateAccuracy(text: string): number {
    // This is a simplified heuristic
    // In production, you'd verify facts against reliable sources
    const lowerText = text.toLowerCase();

    if (lowerText.includes("unsure") || lowerText.includes("may be") || lowerText.includes("might be")) {
      return 50;
    }

    return 70; // Default moderate confidence
  }

  /**
   * Extract consensus keywords across all responses
   */
  private extractConsensusKeywords(responses: LLMResponse[]): string[] {
    const allKeywords: { [key: string]: number } = {};

    responses.forEach(response => {
      response.keywords.forEach(keyword => {
        allKeywords[keyword] = (allKeywords[keyword] || 0) + 1;
      });
    });

    // Get keywords mentioned by multiple models
    return Object.entries(allKeywords)
      .filter(([_, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word]) => word);
  }

  /**
   * Calculate visibility score
   */
  private calculateVisibilityScore(responses: LLMResponse[]): number {
    const avgKnowledge = this.calculateAverage(responses.map(r => r.knowledgeLevel));
    const modelsWithKnowledge = responses.filter(r => r.knowledgeLevel > 20).length;
    const coverage = (modelsWithKnowledge / responses.length) * 100;

    return (avgKnowledge * 0.7) + (coverage * 0.3);
  }

  /**
   * Generate summary of LLM analysis
   */
  private generateSummary(name: string, responses: LLMResponse[], avgKnowledge: number, avgSentiment: number): string {
    const knownBy = responses.filter(r => r.knowledgeLevel > 20).length;
    const total = responses.length;

    let summary = `${name} is `;

    if (avgKnowledge < 20) {
      summary += `largely unknown to major LLMs (${knownBy}/${total} models have limited or no information). `;
    } else if (avgKnowledge < 50) {
      summary += `somewhat known to LLMs (${knownBy}/${total} models have some information). `;
    } else if (avgKnowledge < 80) {
      summary += `well-known to LLMs (${knownBy}/${total} models have good information). `;
    } else {
      summary += `highly recognized by LLMs (${knownBy}/${total} models have extensive information). `;
    }

    if (avgSentiment > 0.3) {
      summary += `The overall sentiment is positive, indicating a strong personal brand.`;
    } else if (avgSentiment > -0.3) {
      summary += `The sentiment is neutral, suggesting room for brand enhancement.`;
    } else {
      summary += `There are opportunities to improve brand perception.`;
    }

    return summary;
  }

  /**
   * Calculate average of array
   */
  private calculateAverage(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  }
}
