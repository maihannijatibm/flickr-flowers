import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Flower } from '../interfaces/flower.interface';
import { APP_CONSTANTS } from '../app.constants';

@Injectable({
  providedIn: 'root',
})
export class FlickrService {
  private readonly _httpClient = inject(HttpClient);

  getAllFlowers(): Observable<Flower[]> {
    const apiUrl = this.getAllFlowersUrl();
    return this._httpClient.get<Flower[]>(apiUrl);
  }

  getFlowersByColor(color: string): Observable<Flower[]> {
    const apiUrl = this.getFlowersByColorUrl(color);
    return this._httpClient.get<Flower[]>(apiUrl);
  }

  private getAllFlowersUrl(): string {
    return `${APP_CONSTANTS.FLICKR_API_PREFIX}${APP_CONSTANTS.FLICKR_SECRET}${APP_CONSTANTS.FLICKR_API_SUFFIX}20`;
  }

  private getFlowersByColorUrl(color: string): string {
    return `${APP_CONSTANTS.FLICKR_API_PREFIX}${APP_CONSTANTS.FLICKR_SECRET}${APP_CONSTANTS.FLICKR_API_SUFFIX}20&color_codes=${color}`;
  }
}
