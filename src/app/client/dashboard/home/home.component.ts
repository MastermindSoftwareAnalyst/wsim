import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { UserService, UserProfile } from '@core/services/user.service';
import { NotificationService } from '@core/services/notification.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  user: UserProfile | null = null;
  unreadCount: number = 0;
  totalSavings: number = 0;
  totalGoldGrams: number = 0;
  totalSilverGrams: number = 0;
  portfolioValue: number = 0;
  profitLoss: number = 0;
  profitLossPercent: number = 0;
  
  quickActions = [
    { icon: 'coins', label: 'Buy Gold', route: '/savings/buy-gold', gradient: 'gradient-gold' },
    { icon: 'gem', label: 'Buy Silver', route: '/savings/buy-silver', gradient: 'gradient-silver' },
    { icon: 'piggy-bank', label: 'Start SIP', route: '/savings/create', gradient: 'gradient-premium' },
    { icon: 'gift', label: 'Gift Gold', route: '/savings/gift', gradient: 'gradient-glass' }
  ];

  constructor(
    private router: Router,
    private userService: UserService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
    this.loadNotificationCount();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserProfile(): void {
    this.userService.getProfile()
      .pipe(takeUntil(this.destroy$))
      .subscribe(profile => {
        this.user = profile;
      });
  }


  private loadNotificationCount(): void {
    this.notificationService.unreadCount$
      .pipe(takeUntil(this.destroy$))
      .subscribe(count => {
        this.unreadCount = count;
      });
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }


  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }
}
