import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private loadingMessageSubject = new BehaviorSubject<string>('');
  public loadingMessage$ = this.loadingMessageSubject.asObservable();

  private activeRequests = 0;

  show(message: string = ''): void {
    this.activeRequests++;
    this.loadingSubject.next(true);
    this.loadingMessageSubject.next(message);
  }

  hide(): void {
    this.activeRequests--;
    if (this.activeRequests <= 0) {
      this.activeRequests = 0;
      this.loadingSubject.next(false);
      this.loadingMessageSubject.next('');
    }
  }

  forceHide(): void {
    this.activeRequests = 0;
    this.loadingSubject.next(false);
    this.loadingMessageSubject.next('');
  }

  get isLoading(): boolean {
    return this.loadingSubject.value;
  }
}
