/**
 * Nutrition Service Tests
 */

import { searchFood, calculateMacros } from '../services/nutrition.service.js';

describe('Nutrition Service', () => {
  describe('searchFood', () => {
    it('should find banana in database', () => {
      const food = searchFood('banana');
      expect(food).toBeTruthy();
      expect(food.name).toBe('banana');
      expect(food.calories).toBe(105);
    });

    it('should return null for unknown food', () => {
      const food = searchFood('unknownfood12345');
      expect(food).toBeNull();
    });
  });

  describe('calculateMacros', () => {
    it('should calculate macros from description', async () => {
      const result = await calculateMacros('I ate a banana and an apple');
      
      expect(result.foods.length).toBeGreaterThan(0);
      expect(result.macros.calories).toBeGreaterThan(0);
    });

    it('should return empty for no matches', async () => {
      const result = await calculateMacros('xyz unknown food');
      
      expect(result.foods.length).toBe(0);
      expect(result.macros.calories).toBe(0);
    });
  });
});
