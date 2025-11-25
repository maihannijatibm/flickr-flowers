import { createAction, props } from '@ngrx/store';
import { Flower } from '../interfaces/flower.interface';

export const getAllFlowers = createAction('GET_FLOWERS');
export const getFlowersByColor = createAction('GET_FLOWERS_BY_COLOR', props<{ color: string }>());

export const getAllFlowersSuccess = createAction(
  'GET_FLOWERS_SUCCESS',
  props<{ flowers: Flower[] }>()
);

export const getFlowersByColorSuccess = createAction(
  'GET_FLOWERS_COLOR_SUCCESS',
  props<{ flowers: Flower[] }>()
);
