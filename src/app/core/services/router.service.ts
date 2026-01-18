import { Injectable } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { Location } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class RouterService {

  constructor(
    private router: Router,
    private location: Location
  ) {}

  navigate(path: string | string[], extras?: NavigationExtras): Promise<boolean> {
    const commands = Array.isArray(path) ? path : [path];
    return this.router.navigate(commands, extras);
  }

  navigateByUrl(url: string, extras?: NavigationExtras): Promise<boolean> {
    return this.router.navigateByUrl(url, extras);
  }

  goBack(): void {
    this.location.back();
  }

  goForward(): void {
    this.location.forward();
  }

  replaceState(path: string): void {
    this.location.replaceState(path);
  }

  getCurrentUrl(): string {
    return this.router.url;
  }

  navigateToLogin(): Promise<boolean> {
    return this.navigate('/auth/login');
  }

  navigateToRegister(): Promise<boolean> {
    return this.navigate('/auth/register');
  }

  navigateToDashboard(): Promise<boolean> {
    return this.navigate('/dashboard');
  }

  navigateToMpin(): Promise<boolean> {
    return this.navigate('/auth/mpin');
  }

  navigateToProfile(): Promise<boolean> {
    return this.navigate('/profile');
  }

  navigateToSavings(): Promise<boolean> {
    return this.navigate('/savings');
  }

  navigateToPayments(): Promise<boolean> {
    return this.navigate('/payments');
  }

  navigateToSettings(): Promise<boolean> {
    return this.navigate('/settings');
  }

  navigateToSupport(): Promise<boolean> {
    return this.navigate('/support');
  }

  navigateToError(error: string): Promise<boolean> {
    return this.navigate('/system/error', { queryParams: { error } });
  }

  navigateToMaintenance(): Promise<boolean> {
    return this.navigate('/system/maintenance');
  }

  navigateToNoInternet(): Promise<boolean> {
    return this.navigate('/system/no-internet');
  }
}
