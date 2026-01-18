import { Injectable } from '@angular/core';
import { Observable, of, forkJoin } from 'rxjs';
import { tap, catchError, delay } from 'rxjs/operators';
import { ThemeService } from './theme.service';
import { StorageService } from './storage.service';

interface AppConfig {
  maintenanceMode: boolean;
  minAppVersion: string;
  currentAppVersion: string;
  featureFlags: {
    enableBiometric: boolean;
    enableReferrals: boolean;
    enableScratchCards: boolean;
    enableFamilySavings: boolean;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AppInitializer {
  private config: AppConfig | null = null;

  constructor(
    private themeService: ThemeService,
    private storage: StorageService,
  ) {}

  init(): Promise<void> {
    return new Promise((resolve) => {
      forkJoin([
        this.loadConfig(),
        this.initializeTheme(),
        this.checkVersion()
      ]).pipe(
        catchError(error => {
          console.error('App initialization error:', error);
          return of(null);
        })
      ).subscribe(() => {
        resolve();
      });
    });
  }

  private loadConfig(): Observable<AppConfig> {
    const mockConfig: AppConfig = {
      maintenanceMode: false,
      minAppVersion: '1.0.0',
      currentAppVersion: '1.0.0',
      featureFlags: {
        enableBiometric: true,
        enableReferrals: true,
        enableScratchCards: true,
        enableFamilySavings: false
      }
    };
    return of(mockConfig).pipe(
      delay(100),
      tap(config => {
        this.config = config;
        this.storage.setObject('app_config', config);
      })
    );
  }

  private initializeTheme(): Observable<void> {
    return of(undefined).pipe(
      tap(() => this.themeService.initTheme())
    );
  }

  private checkVersion(): Observable<boolean> {
    return of(true).pipe(delay(100));
  }

  get appConfig(): AppConfig | null {
    return this.config;
  }

  get isMaintenanceMode(): boolean {
    return this.config?.maintenanceMode ?? false;
  }

  isFeatureEnabled(feature: keyof AppConfig['featureFlags']): boolean {
    return this.config?.featureFlags?.[feature] ?? false;
  }
}
