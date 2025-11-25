import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { FlickrService } from '../services/flowers.service';
import { getAllFlowers, getAllFlowersSuccess, getFlowersByColor, getFlowersByColorSuccess } from './flowers.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { Flower } from '../interfaces/flower.interface';

@Injectable()
export class FlickrEffects {
  private readonly _actions$ = inject(Actions);
  private readonly _flickrService = inject(FlickrService);

  getAllFlowers$ = createEffect(() =>
    this._actions$.pipe(
      ofType(getAllFlowers),
      mergeMap(() =>
        this._flickrService.getAllFlowers().pipe(
          // any should have proper interface here
          map((response: any) => {
            const flowers = response?.photos.photo as Flower[];
            return getAllFlowersSuccess({ flowers });
          }),
          catchError((error) => {
            // proper error handling needed
            console.error(error);
            return of();
          })
        )
      )
    )
  );

  getFlowersByColor$ = createEffect(() =>
    this._actions$.pipe(
      ofType(getFlowersByColor),
      mergeMap(({color}) =>
        this._flickrService.getFlowersByColor(color).pipe(
          // any should have proper interface here
          map((response: any) => {
            const flowers = response?.photos.photo as Flower[];
            return getFlowersByColorSuccess({ flowers });
          }),
          catchError((error) => {
            // proper error handling needed
            console.error(error);
            return of();
          })
        )
      )
    )
  );
}
