import { createFeatureSelector, createSelector } from "@ngrx/store";
import { FlickrState, flickrStoreName } from "./flowers.reducer";

export const selectAllFlowersState = createFeatureSelector<FlickrState>(flickrStoreName);
export const selectAllFlowers = createSelector(selectAllFlowersState, (state: FlickrState) => state?.flowers);
export const selectFlowersByColor = createSelector(selectAllFlowersState, (state: FlickrState) => state?.flowersByColor);