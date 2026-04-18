import { compareFiles } from 'tests/common';
import { describe, expect, it } from 'vitest';

describe('Unbuffered code - collapse', () => {
  it('should collapse sequential unbuffered code lines into a single blockcode when `pugCollapseUnbufferedCode` is enabled', async () => {
    const { expected, actual } = await compareFiles(import.meta.url, {
      formatOptions: { pugCollapseUnbufferedCode: true } as any,
    });
    expect(actual).toBe(expected);
  });
});
