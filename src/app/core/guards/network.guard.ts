import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { OfflineCacheService } from '../services/offline-cache.service';

@Injectable({
  providedIn: 'root'
})
export class NetworkGuard implements CanActivate {

  constructor(
    private offlineCacheService: OfflineCacheService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.offlineCacheService.isOnline$.pipe(
      take(1),
      map(isOnline => {
        if (isOnline) {
          return true;
        }
        return this.router.createUrlTree(['/system/no-internet']);
      })
    );
  }
}
