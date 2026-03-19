const DEFAULT_TTL = 5 * 60 * 1000;
class ApiCache {
  constructor() {
    this.cache = new Map();
    this.defaultTtl = DEFAULT_TTL;
  }
  
  generateKey(url, params = {}) {
    const keys = Object.keys(params).sort();
    const queryString = keys
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
      .join('&');
    
    return queryString ? `${url}?${queryString}` : url;
  }

  get(key) {
    const entry = this.cache.get(key);

    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  set(key, data, ttl = this.defaultTtl) {
    const now = Date.now();
    this.cache.set(key, {
      data,
      cachedAt: now,
      expiresAt: now + ttl
    });
  }

  has(key) {
    const entry = this.cache.get(key);
    if (!entry) return false;
    
    return Date.now() <= entry.expiresAt;
  }

  clear(key) {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear(); 
    }
  }

  getStats() {
    const now = Date.now();
    let validEntries = 0;
    let expiredEntries = 0;

    this.cache.forEach(entry => {
      if (now <= entry.expiresAt) {
        validEntries++;
      } else {
        expiredEntries++;
      }
    });

    return {
      totalEntries: this.cache.size,
      validEntries,
      expiredEntries,
    };
  }
}

const apiCache = new ApiCache();

export default apiCache;
export { ApiCache };
