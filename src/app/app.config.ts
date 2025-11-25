import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { flickrReducer } from './state/flowers.reducer';
import { provideEffects } from '@ngrx/effects';
import { FlickrEffects } from './state/flowers.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({
      flickr: flickrReducer
    }),
    provideEffects([
      FlickrEffects
    ])
  ]
};
