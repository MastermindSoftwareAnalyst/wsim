import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from './auth.service';
import { StorageService } from './storage.service';

export { User };

export interface UserProfile extends User {
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: Address;
  panNumber?: string;
  aadhaarNumber?: string;
  occupation?: string;
  annualIncome?: string;
  bankDetails?: BankDetails[];
  nominees?: Nominee[];
  goldGrams?: number;
  silverGrams?: number;
  activePlans?: number;
  memberSince?: Date;
  loyaltyPoints?: number;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface BankDetails {
  id: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  accountHolderName: string;
  isPrimary: boolean;
}

export interface Nominee {
  id: string;
  name: string;
  relationship: string;
  dateOfBirth: string;
  percentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private profileSubject = new BehaviorSubject<UserProfile | null>(null);
  public profile$ = this.profileSubject.asObservable();

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {}

  getProfile(): Observable<UserProfile> {
    const mockProfile: UserProfile = {
      id: 'usr_abc123',
      mobile: '+91 98765 43210',
      phone: '+91 98765 43210',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@email.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      kycStatus: 'verified',
      createdAt: new Date('2024-01-15'),
      dateOfBirth: '1990-05-15',
      gender: 'Male',
      address: {
        line1: '123, Gold Tower',
        line2: 'MG Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India'
      },
      panNumber: 'ABCDE1234F',
      aadhaarNumber: '****-****-5678',
      goldGrams: 125.50,
      silverGrams: 250.75,
      activePlans: 3,
      memberSince: new Date('2024-01-15'),
      loyaltyPoints: 5420,
      bankDetails: [
        {
          id: 'bank_1',
          accountNumber: '****5678',
          ifscCode: 'HDFC0001234',
          bankName: 'HDFC Bank',
          accountHolderName: 'Rahul Sharma',
          isPrimary: true
        }
      ],
      nominees: [
        {
          id: 'nom_1',
          name: 'Priya Sharma',
          relationship: 'Spouse',
          dateOfBirth: '1992-08-20',
          percentage: 100
        }
      ]
    };
    return of(mockProfile).pipe(
      delay(500),
      tap(profile => this.profileSubject.next(profile))
    );
  }

  updateProfile(data: Partial<UserProfile>): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Profile updated successfully' }).pipe(delay(1000));
  }

  updateAvatar(file: File): Observable<{ success: boolean; avatarUrl: string }> {
    return of({ 
      success: true, 
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + Math.random() 
    }).pipe(delay(1500));
  }

  addBankAccount(data: Omit<BankDetails, 'id'>): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Bank account added successfully' }).pipe(delay(1000));
  }

  deleteBankAccount(id: string): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Bank account removed successfully' }).pipe(delay(500));
  }

  addNominee(data: Omit<Nominee, 'id'>): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Nominee added successfully' }).pipe(delay(1000));
  }

  updateNominee(id: string, data: Partial<Nominee>): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Nominee updated successfully' }).pipe(delay(1000));
  }

  deleteNominee(id: string): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Nominee removed successfully' }).pipe(delay(500));
  }

  deactivateAccount(): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Account deactivated successfully' }).pipe(delay(1000));
  }

  deleteAccount(): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Account deletion request submitted' }).pipe(delay(1000));
  }

  getCurrentUser(): Observable<UserProfile> {
    return this.getProfile();
  }

  logout(): void {
    this.profileSubject.next(null);
  }
}
