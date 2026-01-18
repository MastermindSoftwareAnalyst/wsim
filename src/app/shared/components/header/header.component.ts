import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  @Input() title: string = '';
  @Input() showBack: boolean = false;
  @Input() showLogo: boolean = false;
  @Input() showNotification: boolean = false;
  @Input() showProfile: boolean = false;
  @Input() notificationCount: number = 0;
  @Input() profileImage: string = '';
  
  @Output() backClick = new EventEmitter<void>();
  @Output() notificationClick = new EventEmitter<void>();
  @Output() profileClick = new EventEmitter<void>();

  constructor(
    private location: Location,
    private router: Router
  ) {}

  onBack(): void {
    if (this.backClick.observers.length > 0) {
      this.backClick.emit();
    } else {
      this.location.back();
    }
  }

  onNotificationClick(): void {
    if (this.notificationClick.observers.length > 0) {
      this.notificationClick.emit();
    } else {
      this.router.navigate(['/notifications']);
    }
  }

  onProfileClick(): void {
    if (this.profileClick.observers.length > 0) {
      this.profileClick.emit();
    } else {
      this.router.navigate(['/profile']);
    }
  }
}
