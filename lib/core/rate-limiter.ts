import { LRUCache } from 'lru-cache';

interface RateLimitConfig {
    uniqueTokenPerInterval: number; // Max number of unique users/IPs to track
    interval: number; // Interval in milliseconds (e.g., 900000 for 15 mins)
    limit: number; // Max requests per interval
}

export class RateLimiter {
    private tokenCache: LRUCache<string, number[]>;
    private config: RateLimitConfig;

    constructor(config: RateLimitConfig) {
        this.config = config;
        this.tokenCache = new LRUCache({
            max: config.uniqueTokenPerInterval || 500,
            ttl: config.interval,
        });
    }

    public check(token: string): { success: boolean; limit: number; remaining: number; reset: number } {
        const now = Date.now();
        const tokenCount = this.tokenCache.get(token) || [0];

        // Clean up old timestamps
        const validTimestamps = tokenCount.filter((timestamp) => now - timestamp < this.config.interval);

        // Check if limit exceeded
        if (validTimestamps.length >= this.config.limit) {
            return {
                success: false,
                limit: this.config.limit,
                remaining: 0,
                reset: validTimestamps[0] + this.config.interval
            }
        }

        // Add new timestamp
        validTimestamps.push(now);
        this.tokenCache.set(token, validTimestamps);

        return {
            success: true,
            limit: this.config.limit,
            remaining: this.config.limit - validTimestamps.length,
            reset: now + this.config.interval
        };
    }
}

// Global Rate Limiter Instance (100 requests per 15 minutes)
export const rateLimiter = new RateLimiter({
    uniqueTokenPerInterval: 500,
    interval: 15 * 60 * 1000,
    limit: 100,
});
