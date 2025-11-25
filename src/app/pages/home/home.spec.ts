import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomePage } from './home.page';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { selectAllFlowers, selectFlowersByColor } from '../../state/flowers.selector';
import { CommonModule } from '@angular/common';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let store: MockStore;

  const mockAllFlowers = [{ id: '1', title: 'Rose' }];
  const mockFlowersByColor = [{ id: '2', title: 'Red Rose' }];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule],
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectAllFlowers, value: mockAllFlowers },
            { selector: selectFlowersByColor, value: mockFlowersByColor },
          ],
        }),
        HomePage,
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
