import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly PREFIX = 'wsim_';

  constructor() {}

  set(key: string, value: string): void {
    try {
      localStorage.setItem(this.PREFIX + key, value);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  get(key: string): string | null {
    try {
      return localStorage.getItem(this.PREFIX + key);
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(this.PREFIX + key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  clear(): void {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(this.PREFIX));
      keys.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  setObject<T>(key: string, value: T): void {
    this.set(key, JSON.stringify(value));
  }

  getObject<T>(key: string): T | null {
    const value = this.get(key);
    if (value) {
      try {
        return JSON.parse(value) as T;
      } catch {
        return null;
      }
    }
    return null;
  }

  setSession(key: string, value: string): void {
    try {
      sessionStorage.setItem(this.PREFIX + key, value);
    } catch (error) {
      console.error('Error saving to sessionStorage:', error);
    }
  }

  getSession(key: string): string | null {
    try {
      return sessionStorage.getItem(this.PREFIX + key);
    } catch (error) {
      console.error('Error reading from sessionStorage:', error);
      return null;
    }
  }

  removeSession(key: string): void {
    try {
      sessionStorage.removeItem(this.PREFIX + key);
    } catch (error) {
      console.error('Error removing from sessionStorage:', error);
    }
  }

  clearSession(): void {
    try {
      const keys = Object.keys(sessionStorage).filter(k => k.startsWith(this.PREFIX));
      keys.forEach(key => sessionStorage.removeItem(key));
    } catch (error) {
      console.error('Error clearing sessionStorage:', error);
    }
  }
}
