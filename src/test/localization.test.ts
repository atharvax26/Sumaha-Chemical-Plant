import { describe, expect, it } from 'vitest';
import { translate } from '@/features/sumaha/localization';

describe('workspace language translations', () => {
  it('translates the Settings language control into Marathi', () => {
    expect(translate('Language', 'Marathi')).toBe('भाषा');
  });

  it('keeps the English workspace copy when English is selected', () => {
    expect(translate('Settings', 'English')).toBe('Settings');
  });
});