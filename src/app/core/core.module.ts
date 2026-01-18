import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { NotificationService } from './services/notification.service';
import { RouterService } from './services/router.service';
import { SessionService } from './services/session.service';
import { OfflineCacheService } from './services/offline-cache.service';
import { ThemeService } from './services/theme.service';
import { LoaderService } from './services/loader.service';
import { ToastService } from './services/toast.service';
import { StorageService } from './services/storage.service';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [
    AuthService,
    UserService,
    NotificationService,
    RouterService,
    SessionService,
    OfflineCacheService,
    ThemeService,
    LoaderService,
    ToastService,
    StorageService
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only.');
    }
  }
}
