import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject, timer } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class SessionService implements OnDestroy {
  private readonly SESSION_TIMEOUT = 5 * 60 * 1000;
  private readonly WARNING_TIME = 60 * 1000;
  
  private destroy$ = new Subject<void>();
  private sessionTimer: any;
  private warningTimer: any;
  
  private sessionActiveSubject = new BehaviorSubject<boolean>(true);
  public sessionActive$ = this.sessionActiveSubject.asObservable();
  
  private showWarningSubject = new BehaviorSubject<boolean>(false);
  public showWarning$ = this.showWarningSubject.asObservable();
  
  private remainingTimeSubject = new BehaviorSubject<number>(this.SESSION_TIMEOUT);
  public remainingTime$ = this.remainingTimeSubject.asObservable();

  constructor(
    private storage: StorageService,
    private authService: AuthService
  ) {
    this.initializeSession();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.clearTimers();
  }

  private initializeSession(): void {
    if (this.authService.isAuthenticated) {
      this.startSession();
    }

    this.authService.isAuthenticated$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(isAuth => {
      if (isAuth) {
        this.startSession();
      } else {
        this.endSession();
      }
    });
  }

  startSession(): void {
    this.clearTimers();
    this.sessionActiveSubject.next(true);
    this.showWarningSubject.next(false);
    this.remainingTimeSubject.next(this.SESSION_TIMEOUT);
    this.storage.set('session_start', Date.now().toString());
    this.startTimers();
  }

  private startTimers(): void {
    this.warningTimer = setTimeout(() => {
      this.showWarningSubject.next(true);
      this.startCountdown();
    }, this.SESSION_TIMEOUT - this.WARNING_TIME);

    this.sessionTimer = setTimeout(() => {
      this.expireSession();
    }, this.SESSION_TIMEOUT);
  }

  private startCountdown(): void {
    let remaining = this.WARNING_TIME;
    const countdown = setInterval(() => {
      remaining -= 1000;
      this.remainingTimeSubject.next(remaining);
      if (remaining <= 0) {
        clearInterval(countdown);
      }
    }, 1000);
  }

  refreshSession(): void {
    this.startSession();
  }

  private expireSession(): void {
    this.sessionActiveSubject.next(false);
    this.showWarningSubject.next(false);
    this.authService.logout();
  }

  endSession(): void {
    this.clearTimers();
    this.sessionActiveSubject.next(false);
    this.showWarningSubject.next(false);
    this.storage.remove('session_start');
  }

  private clearTimers(): void {
    if (this.sessionTimer) {
      clearTimeout(this.sessionTimer);
    }
    if (this.warningTimer) {
      clearTimeout(this.warningTimer);
    }
  }

  extendSession(): void {
    this.refreshSession();
  }

  getSessionDuration(): number {
    const startTime = this.storage.get('session_start');
    if (startTime) {
      return Date.now() - parseInt(startTime, 10);
    }
    return 0;
  }
}
