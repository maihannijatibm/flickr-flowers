import { createReducer, on } from '@ngrx/store';
import { Flower } from '../interfaces/flower.interface';
import { getAllFlowers, getAllFlowersSuccess, getFlowersByColor, getFlowersByColorSuccess } from './flowers.actions';

export const flickrStoreName = 'flickr';

export interface FlickrState {
  isLoading: boolean;
  flowers?: Flower[] | null;
  flowersByColor?: Flower[] | null;
  error?: boolean;
}

export const initialState: FlickrState = {
  isLoading: false,
  flowers: null,
  flowersByColor: null,
  error: false,
};

export const flickrReducer = createReducer(
  initialState,
  on(getAllFlowers, (state: FlickrState) => {
    return {
      ...state,
      isLoading: true,
      error: false,
    };
  }),
  on(getAllFlowersSuccess, (state, { flowers }) => ({
    ...state,
    flowers,
    isLoading: false,
    error: false,
  })),
  on(getFlowersByColor, (state: FlickrState) => {
    return {
      ...state,
      isLoading: true,
      error: false,
    };
  }),
  on(getFlowersByColorSuccess, (state, { flowers }) => ({
    ...state,
    flowersByColor: flowers,
    isLoading: false,
    error: false,
  }))
);
