/**
 * PersonaGEO Social Media Scraper Service
 * Analyzes personal brand presence across multiple platforms
 */

import axios from 'axios';
import * as cheerio from 'cheerio';

export interface SocialProfile {
  platform: string;
  exists: boolean;
  url?: string;
  followers?: number;
  posts?: number;
  bio?: string;
  verified?: boolean;
  lastActivity?: string;
  visibility: number; // 0-100
  engagement?: number; // 0-100
  sentiment?: number; // -1 to 1
  mentions?: number;
  content?: string[];
}

export interface SocialAnalysisResult {
  profiles: SocialProfile[];
  totalVisibility: number;
  averageSentiment: number;
  platformsFound: number;
  totalMentions: number;
}

export class SocialScraper {
  private headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  };

  /**
   * Analyze all social platforms for a given name
   */
  async analyzeName(fullName: string): Promise<SocialAnalysisResult> {
    const profiles = await Promise.all([
      this.analyzeGitHub(fullName),
      this.analyzeReddit(fullName),
      this.analyzeLinkedIn(fullName),
      this.analyzeTwitter(fullName),
      this.analyzeInstagram(fullName),
      this.analyzeMedium(fullName),
      this.analyzeDevTo(fullName),
      this.analyzeHackerNews(fullName),
    ]);

    const validProfiles = profiles.filter(p => p.exists);
    const totalVisibility = validProfiles.reduce((sum, p) => sum + p.visibility, 0) / Math.max(profiles.length, 1);
    const averageSentiment = validProfiles.reduce((sum, p) => sum + (p.sentiment || 0), 0) / Math.max(validProfiles.length, 1);
    const totalMentions = validProfiles.reduce((sum, p) => sum + (p.mentions || 0), 0);

    return {
      profiles,
      totalVisibility,
      averageSentiment,
      platformsFound: validProfiles.length,
      totalMentions,
    };
  }

  /**
   * Analyze GitHub presence
   */
  private async analyzeGitHub(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);
      const url = `https://api.github.com/users/${username}`;

      const response = await axios.get(url, {
        headers: this.headers,
        timeout: 10000,
        validateStatus: (status) => status < 500
      });

      if (response.status === 404) {
        return this.createEmptyProfile('GitHub');
      }

      const data = response.data;
      const visibility = this.calculateGitHubVisibility(data);

      return {
        platform: 'GitHub',
        exists: true,
        url: data.html_url,
        followers: data.followers,
        posts: data.public_repos,
        bio: data.bio,
        verified: data.followers > 100,
        visibility,
        engagement: Math.min(100, (data.followers + data.public_repos * 2) / 10),
        sentiment: 0.5,
      };
    } catch (error) {
      console.error('GitHub analysis error:', error);
      return this.createEmptyProfile('GitHub');
    }
  }

  /**
   * Analyze Reddit presence
   */
  private async analyzeReddit(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);
      const url = `https://www.reddit.com/user/${username}/about.json`;

      const response = await axios.get(url, {
        headers: this.headers,
        timeout: 10000,
        validateStatus: (status) => status < 500
      });

      if (response.status === 404 || response.data.error === 404) {
        return this.createEmptyProfile('Reddit');
      }

      const data = response.data.data;
      const karma = (data.link_karma || 0) + (data.comment_karma || 0);
      const visibility = Math.min(100, karma / 100);

      return {
        platform: 'Reddit',
        exists: true,
        url: `https://www.reddit.com/user/${username}`,
        followers: data.subreddit?.subscribers || 0,
        posts: data.link_karma / 10,
        bio: data.subreddit?.public_description,
        verified: data.verified,
        visibility,
        engagement: Math.min(100, karma / 50),
        sentiment: 0.3,
      };
    } catch (error) {
      console.error('Reddit analysis error:', error);
      return this.createEmptyProfile('Reddit');
    }
  }

  /**
   * Analyze LinkedIn presence (limited without API access)
   */
  private async analyzeLinkedIn(fullName: string): Promise<SocialProfile> {
    try {
      const slug = this.nameToSlug(fullName);
      const searchUrl = `https://www.linkedin.com/in/${slug}`;

      // Note: LinkedIn is difficult to scrape due to anti-bot measures
      // This is a simplified check
      const response = await axios.head(searchUrl, {
        headers: this.headers,
        timeout: 10000,
        validateStatus: (status) => status < 500,
        maxRedirects: 0
      });

      const exists = response.status === 200;

      return {
        platform: 'LinkedIn',
        exists,
        url: exists ? searchUrl : undefined,
        visibility: exists ? 60 : 0,
        sentiment: 0.7,
      };
    } catch (error) {
      return this.createEmptyProfile('LinkedIn');
    }
  }

  /**
   * Analyze Twitter/X presence
   */
  private async analyzeTwitter(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);

      // Twitter requires API access for detailed data
      // This is a simplified presence check
      return {
        platform: 'Twitter/X',
        exists: false,
        visibility: 0,
        sentiment: 0,
      };
    } catch (error) {
      return this.createEmptyProfile('Twitter/X');
    }
  }

  /**
   * Analyze Instagram presence
   */
  private async analyzeInstagram(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);

      // Instagram requires API access
      // This is a placeholder
      return {
        platform: 'Instagram',
        exists: false,
        visibility: 0,
        sentiment: 0,
      };
    } catch (error) {
      return this.createEmptyProfile('Instagram');
    }
  }

  /**
   * Analyze Medium presence
   */
  private async analyzeMedium(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);
      const url = `https://medium.com/@${username}`;

      const response = await axios.get(url, {
        headers: this.headers,
        timeout: 10000,
        validateStatus: (status) => status < 500
      });

      const exists = response.status === 200;

      return {
        platform: 'Medium',
        exists,
        url: exists ? url : undefined,
        visibility: exists ? 50 : 0,
        sentiment: 0.6,
      };
    } catch (error) {
      return this.createEmptyProfile('Medium');
    }
  }

  /**
   * Analyze Dev.to presence
   */
  private async analyzeDevTo(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);
      const url = `https://dev.to/api/users/by_username?url=${username}`;

      const response = await axios.get(url, {
        headers: this.headers,
        timeout: 10000,
        validateStatus: (status) => status < 500
      });

      if (response.status === 404) {
        return this.createEmptyProfile('Dev.to');
      }

      const data = response.data;

      return {
        platform: 'Dev.to',
        exists: true,
        url: `https://dev.to/${username}`,
        visibility: 40,
        sentiment: 0.5,
      };
    } catch (error) {
      return this.createEmptyProfile('Dev.to');
    }
  }

  /**
   * Analyze Hacker News presence
   */
  private async analyzeHackerNews(fullName: string): Promise<SocialProfile> {
    try {
      const username = this.nameToUsername(fullName);
      const url = `https://hacker-news.firebaseio.com/v0/user/${username}.json`;

      const response = await axios.get(url, {
        timeout: 10000,
        validateStatus: (status) => status < 500
      });

      if (response.status === 404 || !response.data) {
        return this.createEmptyProfile('Hacker News');
      }

      const data = response.data;
      const karma = data.karma || 0;

      return {
        platform: 'Hacker News',
        exists: true,
        url: `https://news.ycombinator.com/user?id=${username}`,
        visibility: Math.min(100, karma / 50),
        sentiment: 0.4,
        engagement: Math.min(100, karma / 25),
      };
    } catch (error) {
      return this.createEmptyProfile('Hacker News');
    }
  }

  /**
   * Helper: Calculate GitHub visibility score
   */
  private calculateGitHubVisibility(data: any): number {
    const followers = data.followers || 0;
    const repos = data.public_repos || 0;
    const gists = data.public_gists || 0;

    const score = (followers * 2) + (repos * 1.5) + (gists * 0.5);
    return Math.min(100, score / 10);
  }

  /**
   * Helper: Convert name to username format
   */
  private nameToUsername(name: string): string {
    return name.toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[^a-z0-9-_]/g, '');
  }

  /**
   * Helper: Convert name to slug format
   */
  private nameToSlug(name: string): string {
    return name.toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  }

  /**
   * Helper: Create empty profile
   */
  private createEmptyProfile(platform: string): SocialProfile {
    return {
      platform,
      exists: false,
      visibility: 0,
      sentiment: 0,
    };
  }
}
