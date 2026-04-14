import { describe, it, expect } from 'vitest';
import { AppConfig } from './types';
import { defaultConfig } from './config/defaultConfig';

describe('Project Setup', () => {
  it('T0.1.test: Vitest config resolves correctly', () => {
    expect(true).toBe(true);
  });

  it('T0.2.test: TypeScript compilation succeeds with sample data', () => {
    const config: AppConfig = defaultConfig;
    expect(config.location.name).toBe('כפר חב"ד');
  });
});
