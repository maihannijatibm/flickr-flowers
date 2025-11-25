import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { getAllFlowers, getFlowersByColor } from '../../state/flowers.actions';
import { selectAllFlowers, selectFlowersByColor } from '../../state/flowers.selector';
import { CommonModule } from '@angular/common';
import { FilterButton } from '../../interfaces/button.interface';
import { APP_CONSTANTS } from '../../app.constants';
import { BehaviorSubject, iif, switchMap } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  imports: [CommonModule],
})
export class HomePage implements OnInit {
  readonly FLICKR_URL = 'https://live.staticflickr.com/';
  private readonly _store = inject(Store);

  private readonly allFlowers$ = this._store.select(selectAllFlowers);
  private readonly flowersByColor$ = this._store.select(selectFlowersByColor);

  // Ideally, labels in lang files
  readonly buttons: FilterButton[] = APP_CONSTANTS.BUTTONS;

  // by default, All filter
  filterSelected = this.buttons[0];

  private filterSelected$ = new BehaviorSubject(this.filterSelected);

  readonly flowers$ = this.filterSelected$.pipe(
    switchMap((filterSelected) =>
      iif(
        () => filterSelected.id === this.buttons[0].id,
        this._store.select(selectAllFlowers),
        this._store.select(selectFlowersByColor)
      )
    )
  );

  ngOnInit(): void {
    this._store.dispatch(getAllFlowers());
  }

  getFlowers(button: FilterButton): void {
    this.filterSelected = button;
    this.filterSelected$.next(this.filterSelected);

    if (this.filterSelected.id === this.buttons[0].id) {
      this._store.dispatch(getAllFlowers());
    } else {
      this._store.dispatch(getFlowersByColor({ color: button.id }));
    }
  }

  onGetFlowersByColor(button: FilterButton): void {
    this.filterSelected = button;
    this._store.dispatch(getFlowersByColor({ color: button.id }));
  }
}
