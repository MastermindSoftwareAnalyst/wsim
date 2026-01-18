import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
  private excludedUrls: string[] = [
    '/api/prices',
    '/api/notifications/count'
  ];

  constructor(private loaderService: LoaderService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const shouldShowLoader = !this.excludedUrls.some(url => request.url.includes(url));

    if (shouldShowLoader) {
      this.loaderService.show();
    }

    return next.handle(request).pipe(
      finalize(() => {
        if (shouldShowLoader) {
          this.loaderService.hide();
        }
      })
    );
  }
}
