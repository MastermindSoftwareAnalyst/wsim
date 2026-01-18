import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, fromEvent, merge, of } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { StorageService } from './storage.service';

interface CacheItem<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

@Injectable({
  providedIn: 'root'
})
export class OfflineCacheService {
  private readonly CACHE_PREFIX = 'offline_cache_';
  private readonly DEFAULT_EXPIRY = 24 * 60 * 60 * 1000;

  private isOnlineSubject = new BehaviorSubject<boolean>(navigator.onLine);
  public isOnline$ = this.isOnlineSubject.asObservable();

  constructor(private storage: StorageService) {
    this.monitorNetworkStatus();
  }

  private monitorNetworkStatus(): void {
    merge(
      fromEvent(window, 'online').pipe(map(() => true)),
      fromEvent(window, 'offline').pipe(map(() => false))
    ).pipe(
      startWith(navigator.onLine)
    ).subscribe(isOnline => {
      this.isOnlineSubject.next(isOnline);
    });
  }

  get isOnline(): boolean {
    return this.isOnlineSubject.value;
  }

  set<T>(key: string, data: T, expiryMs: number = this.DEFAULT_EXPIRY): void {
    const cacheItem: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      expiry: expiryMs
    };
    this.storage.set(this.CACHE_PREFIX + key, JSON.stringify(cacheItem));
  }

  get<T>(key: string): T | null {
    const cached = this.storage.get(this.CACHE_PREFIX + key);
    if (!cached) return null;

    try {
      const cacheItem: CacheItem<T> = JSON.parse(cached);
      const isExpired = Date.now() - cacheItem.timestamp > cacheItem.expiry;
      
      if (isExpired) {
        this.remove(key);
        return null;
      }
      
      return cacheItem.data;
    } catch {
      return null;
    }
  }

  remove(key: string): void {
    this.storage.remove(this.CACHE_PREFIX + key);
  }

  clear(): void {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(this.CACHE_PREFIX));
    keys.forEach(key => localStorage.removeItem(key));
  }

  getWithFallback<T>(key: string, fetchFn: () => Observable<T>, expiryMs?: number): Observable<T> {
    if (this.isOnline) {
      return new Observable<T>(subscriber => {
        fetchFn().subscribe({
          next: (data) => {
            this.set(key, data, expiryMs);
            subscriber.next(data);
            subscriber.complete();
          },
          error: (err) => {
            const cached = this.get<T>(key);
            if (cached) {
              subscriber.next(cached);
              subscriber.complete();
            } else {
              subscriber.error(err);
            }
          }
        });
      });
    } else {
      const cached = this.get<T>(key);
      if (cached) {
        return of(cached);
      }
      return new Observable<T>(subscriber => {
        subscriber.error(new Error('Offline and no cached data available'));
      });
    }
  }

  getCacheAge(key: string): number | null {
    const cached = this.storage.get(this.CACHE_PREFIX + key);
    if (!cached) return null;

    try {
      const cacheItem = JSON.parse(cached);
      return Date.now() - cacheItem.timestamp;
    } catch {
      return null;
    }
  }

  isCacheValid(key: string): boolean {
    return this.get(key) !== null;
  }
}
