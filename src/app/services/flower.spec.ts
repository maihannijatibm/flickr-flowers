import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { APP_CONSTANTS } from '../app.constants';
import { Flower } from '../interfaces/flower.interface';
import { FlickrService } from './flickr.service';

describe('FlickrService', () => {
  let service: FlickrService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FlickrService],
    });

    service = TestBed.inject(FlickrService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all flowers', () => {
    const flowers: Flower[] = [
      { id: '1', server: '34324', secret: '3sf', title: '333' },
      { id: '2', server: '343224', secret: '3sf', title: '444' },
    ];

    service.getAllFlowers().subscribe((flowers) => {
      expect(flowers.length).toBe(2);
      expect(flowers).toEqual(flowers);
    });

    const req = httpMock.expectOne(
      `${APP_CONSTANTS.FLICKR_API_PREFIX}${APP_CONSTANTS.FLICKR_SECRET}${APP_CONSTANTS.FLICKR_API_SUFFIX}20`
    );
    expect(req.request.method).toBe('GET');
    req.flush(flowers);
  });

  it('should fetch flowers by color', () => {
    const color = 'red';
    const flowers: Flower[] = [{ id: '1', server: '34324', secret: '3sf', title: '333' }];
    service.getFlowersByColor(color).subscribe((flowers) => {
      expect(flowers.length).toBe(1);
      expect(flowers).toEqual(flowers);
    });

    const req = httpMock.expectOne(
      `${APP_CONSTANTS.FLICKR_API_PREFIX}${APP_CONSTANTS.FLICKR_SECRET}${APP_CONSTANTS.FLICKR_API_SUFFIX}20&color_codes=${color}`
    );
    expect(req.request.method).toBe('GET');
    req.flush(flowers);
  });
});
