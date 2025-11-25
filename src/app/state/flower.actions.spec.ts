import * as FlowerActions from './flowers.actions';

describe('Flower Actions', () => {
  it('should create getAllFlowers action', () => {
    const action = FlowerActions.getAllFlowers();
    expect(action.type).toBe('GET_FLOWERS');
  });

  it('should create getFlowersByColor action with color param', () => {
    const color = 'red';
    const action = FlowerActions.getFlowersByColor({ color });
    expect(action.type).toBe('GET_FLOWERS_BY_COLOR');
    expect(action.color).toBe(color);
  });
});
