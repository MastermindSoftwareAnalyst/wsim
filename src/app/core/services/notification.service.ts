import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'alert' | 'promo';
  title: string;
  message: string;
  date: Date;
  isRead: boolean;
  actionUrl?: string;
  imageUrl?: string;
}

export interface PriceAlert {
  id: string;
  metal: 'gold' | 'silver';
  metalType?: 'gold' | 'silver';
  targetPrice: number;
  condition: 'above' | 'below';
  isActive: boolean;
  createdAt: Date;
  triggeredAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  private unreadCountSubject = new BehaviorSubject<number>(0);
  public unreadCount$ = this.unreadCountSubject.asObservable();

  constructor() {
    this.loadNotifications();
  }

  private loadNotifications(): void {
    this.getNotifications().subscribe();
  }

  getNotifications(): Observable<Notification[]> {
    const mockNotifications: Notification[] = [
      {
        id: 'notif_1',
        type: 'success',
        title: 'Payment Successful',
        message: 'Your monthly deposit of ₹5,000 has been credited successfully.',
        date: new Date('2024-01-15T10:30:00'),
        isRead: false,
        actionUrl: '/transactions'
      },
      {
        id: 'notif_2',
        type: 'alert',
        title: 'Gold Price Alert',
        message: 'Gold price has dropped below ₹6,200/g. Great time to invest!',
        date: new Date('2024-01-14T09:15:00'),
        isRead: false,
        actionUrl: '/dashboard'
      },
      {
        id: 'notif_3',
        type: 'promo',
        title: '🎉 Festival Offer',
        message: 'Get extra 0.5% bonus on all deposits this Pongal!',
        date: new Date('2024-01-13T08:00:00'),
        isRead: true,
        actionUrl: '/savings/create',
        imageUrl: 'assets/images/pongal-offer.jpg'
      },
      {
        id: 'notif_4',
        type: 'info',
        title: 'AutoPay Reminder',
        message: 'Your next AutoPay of ₹5,000 is scheduled for Feb 1.',
        date: new Date('2024-01-12T12:00:00'),
        isRead: true,
        actionUrl: '/payments/autopay'
      },
      {
        id: 'notif_5',
        type: 'warning',
        title: 'KYC Update Required',
        message: 'Please update your address proof to continue uninterrupted services.',
        date: new Date('2024-01-10T15:30:00'),
        isRead: true,
        actionUrl: '/profile/kyc'
      }
    ];
    return of(mockNotifications).pipe(
      delay(500),
      tap(notifications => {
        this.notificationsSubject.next(notifications);
        this.unreadCountSubject.next(notifications.filter(n => !n.isRead).length);
      })
    );
  }

  markAsRead(id: string): Observable<{ success: boolean }> {
    const notifications = this.notificationsSubject.value.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    );
    this.notificationsSubject.next(notifications);
    this.unreadCountSubject.next(notifications.filter(n => !n.isRead).length);
    return of({ success: true }).pipe(delay(200));
  }

  markAllAsRead(): Observable<{ success: boolean }> {
    const notifications = this.notificationsSubject.value.map(n => ({ ...n, isRead: true }));
    this.notificationsSubject.next(notifications);
    this.unreadCountSubject.next(0);
    return of({ success: true }).pipe(delay(200));
  }

  deleteNotification(id: string): Observable<{ success: boolean }> {
    const notifications = this.notificationsSubject.value.filter(n => n.id !== id);
    this.notificationsSubject.next(notifications);
    this.unreadCountSubject.next(notifications.filter(n => !n.isRead).length);
    return of({ success: true }).pipe(delay(200));
  }

  getPriceAlerts(): Observable<PriceAlert[]> {
    const mockAlerts: PriceAlert[] = [
      {
        id: 'alert_1',
        metal: 'gold',
        targetPrice: 6200,
        condition: 'below',
        isActive: true,
        createdAt: new Date('2024-01-10')
      },
      {
        id: 'alert_2',
        metal: 'silver',
        targetPrice: 80,
        condition: 'above',
        isActive: true,
        createdAt: new Date('2024-01-12')
      }
    ];
    return of(mockAlerts).pipe(delay(500));
  }

  createPriceAlert(data: Partial<PriceAlert>): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Price alert created' }).pipe(delay(500));
  }

  deletePriceAlert(id: string): Observable<{ success: boolean }> {
    return of({ success: true }).pipe(delay(300));
  }

  togglePriceAlert(id: string): Observable<{ success: boolean }> {
    return of({ success: true }).pipe(delay(300));
  }

  getUnreadCount(): Observable<number> {
    return this.unreadCount$;
  }
}
