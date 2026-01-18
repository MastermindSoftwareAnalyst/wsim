import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  duration?: number;
  dismissible?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private readonly DEFAULT_DURATION = 4000;
  
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  public toasts$ = this.toastsSubject.asObservable();

  private addToast(toast: Omit<Toast, 'id'>): string {
    const id = 'toast_' + Math.random().toString(36).substr(2, 9);
    const newToast: Toast = {
      ...toast,
      id,
      duration: toast.duration ?? this.DEFAULT_DURATION,
      dismissible: toast.dismissible ?? true
    };

    this.toastsSubject.next([...this.toastsSubject.value, newToast]);

    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => this.dismiss(id), newToast.duration);
    }

    return id;
  }

  success(message: string, title?: string, duration?: number): string {
    return this.addToast({ type: 'success', message, title, duration });
  }

  error(message: string, title?: string, duration?: number): string {
    return this.addToast({ type: 'error', message, title, duration: duration ?? 6000 });
  }

  warning(message: string, title?: string, duration?: number): string {
    return this.addToast({ type: 'warning', message, title, duration });
  }

  info(message: string, title?: string, duration?: number): string {
    return this.addToast({ type: 'info', message, title, duration });
  }

  dismiss(id: string): void {
    this.toastsSubject.next(
      this.toastsSubject.value.filter(t => t.id !== id)
    );
  }

  dismissAll(): void {
    this.toastsSubject.next([]);
  }
}
