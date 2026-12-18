package com.roro.placement.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class RedisCacheService {

    private static final Logger log = LoggerFactory.getLogger(RedisCacheService.class);
    private final StringRedisTemplate redisTemplate;

    private record MemoryEntry(String value, Instant expiresAt) {}
    private record RateEntry(AtomicInteger count, Instant windowEnd) {}

    private final Map<String, MemoryEntry> fallbackCache = new ConcurrentHashMap<>();
    private final Map<String, RateEntry> fallbackRates = new ConcurrentHashMap<>();
    private volatile boolean redisWarned = false;

    public RedisCacheService(ObjectProvider<StringRedisTemplate> redisTemplateProvider) {
        this.redisTemplate = redisTemplateProvider.getIfAvailable();
    }

    public void set(String key, String value, Duration ttl) {
        if (redisTemplate != null) {
            try {
                redisTemplate.opsForValue().set(key, value, ttl);
                return;
            } catch (Exception ex) {
                warnOnce(ex);
            }
        }
        fallbackCache.put(key, new MemoryEntry(value, Instant.now().plus(ttl)));
    }

    public String get(String key) {
        if (redisTemplate != null) {
            try {
                return redisTemplate.opsForValue().get(key);
            } catch (Exception ex) {
                warnOnce(ex);
            }
        }
        MemoryEntry entry = fallbackCache.get(key);
        if (entry == null) return null;
        if (Instant.now().isAfter(entry.expiresAt())) {
            fallbackCache.remove(key);
            return null;
        }
        return entry.value();
    }

    public boolean exists(String key) {
        return get(key) != null;
    }

    public void delete(String key) {
        if (redisTemplate != null) {
            try {
                redisTemplate.delete(key);
                return;
            } catch (Exception ex) {
                warnOnce(ex);
            }
        }
        fallbackCache.remove(key);
    }

    public boolean isRateLimited(String bucketKey, int maxRequests, Duration window) {
        if (redisTemplate != null) {
            try {
                Long count = redisTemplate.opsForValue().increment(bucketKey);
                if (count != null && count == 1L) {
                    redisTemplate.expire(bucketKey, window);
                }
                return count != null && count > maxRequests;
            } catch (Exception ex) {
                warnOnce(ex);
            }
        }
        Instant now = Instant.now();
        RateEntry entry = fallbackRates.compute(bucketKey, (k, existing) -> {
            if (existing == null || now.isAfter(existing.windowEnd())) {
                return new RateEntry(new AtomicInteger(1), now.plus(window));
            }
            existing.count().incrementAndGet();
            return existing;
        });
        return entry.count().get() > maxRequests;
    }

    public boolean isRedisAvailable() {
        if (redisTemplate == null) return false;
        try {
            String pong = redisTemplate.getConnectionFactory().getConnection().ping();
            return "PONG".equalsIgnoreCase(pong);
        } catch (Exception ex) {
            return false;
        }
    }

    private void warnOnce(Exception ex) {
        if (!redisWarned) {
            redisWarned = true;
            log.warn("Redis unavailable ({}), using in-memory fallback cache/rate-limiter", ex.getMessage());
        }
    }
}
