import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { userReducer } from './+state/user.reducer';
import { provideEffects } from '@ngrx/effects';
import { UserEffects } from './+state/user.effects';
import { provideStore } from '@ngrx/store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({
      user: userReducer,
    }),
    provideEffects(UserEffects),
  ],
};
