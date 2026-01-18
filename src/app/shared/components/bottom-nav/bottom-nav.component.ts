import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

interface NavItem {
  path: string;
  icon: string;
  label: string;
  exact?: boolean;
}

@Component({
  selector: 'app-bottom-nav',
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss']
})
export class BottomNavComponent implements OnInit {
  currentUrl: string = '';
  
  navItems: NavItem[] = [
    { path: '/dashboard', icon: 'home', label: 'Home', exact: true },
    { path: '/savings', icon: 'piggy-bank', label: 'Savings' },
    { path: '/transactions', icon: 'receipt', label: 'History' },
    { path: '/referrals', icon: 'gift', label: 'Rewards' },
    { path: '/settings', icon: 'cog', label: 'Settings' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.currentUrl = this.router.url;
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentUrl = event.urlAfterRedirects;
    });
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }

  isActive(item: NavItem): boolean {
    if (item.exact) {
      return this.currentUrl === item.path;
    }
    return this.currentUrl.startsWith(item.path);
  }
}
