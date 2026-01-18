import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { environment } from '@environment/environment';


export interface User {
  id: string;
  mobile: string;
  name: string;
  email: string;
  avatar?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
  isNewUser?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  
  private mpinVerifiedSubject = new BehaviorSubject<boolean>(false);
  public mpinVerified$ = this.mpinVerifiedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const token = this.storage.get('auth_token');
    const user = this.storage.get('current_user');
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
      this.isAuthenticatedSubject.next(true);
    }
  }

  sendOtp(mobile: string): Observable<AuthResponse> {
    return of({ success: true, message: 'OTP sent successfully' }).pipe(delay(1000));
  }

  verifyOtp(mobile: string, otp: string): Observable<AuthResponse> {
    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      mobile: mobile,
      name: '',
      email: '',
      kycStatus: 'pending',
      createdAt: new Date()
    };
    return of({ 
      success: true, 
      message: 'OTP verified successfully',
      token: 'mock_token_' + Math.random().toString(36).substr(2, 16),
      user: mockUser
    }).pipe(
      delay(1000),
      tap(response => {
        if (response.success && response.token) {
          this.storage.set('auth_token', response.token);
          if (response.user) {
            this.storage.set('current_user', JSON.stringify(response.user));
            this.currentUserSubject.next(response.user);
          }
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  register(data: { mobile: string; name: string; email: string }): Observable<AuthResponse> {
    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      mobile: data.mobile,
      name: data.name,
      email: data.email,
      kycStatus: 'pending',
      createdAt: new Date()
    };
    return of({
      success: true,
      message: 'Registration successful',
      user: mockUser
    }).pipe(
      delay(1000),
      tap(response => {
        if (response.success && response.user) {
          this.storage.set('current_user', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  setMpin(mpin: string): Observable<AuthResponse> {
    return of({ success: true, message: 'MPIN set successfully' }).pipe(
      delay(500),
      tap(response => {
        if (response.success) {
          this.storage.set('mpin_set', 'true');
        }
      })
    );
  }

  verifyMpin(mpin: string): Observable<AuthResponse> {
    return of({ success: true, message: 'MPIN verified' }).pipe(
      delay(500),
      tap(response => {
        if (response.success) {
          this.mpinVerifiedSubject.next(true);
        }
      })
    );
  }

  resetMpin(mobile: string, otp: string, newMpin: string): Observable<AuthResponse> {
    return of({ success: true, message: 'MPIN reset successfully' }).pipe(delay(1000));
  }

  logout(): void {
    this.storage.remove('auth_token');
    this.storage.remove('current_user');
    this.storage.remove('mpin_set');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.mpinVerifiedSubject.next(false);
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  get isMpinVerified(): boolean {
    return this.mpinVerifiedSubject.value;
  }

  get isMpinSet(): boolean {
    return this.storage.get('mpin_set') === 'true';
  }
}
