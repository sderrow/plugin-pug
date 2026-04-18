import { compareFiles } from 'tests/common';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('Unbuffered code', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warnSpy.mockRestore();
  });

  it('should handle JS statements where the isolated line is only parsable when there is another statement before/afterwards, without logging SyntaxError warnings', async () => {
    const { expected, actual } = await compareFiles(import.meta.url);
    expect(actual).toBe(expected);

    const syntaxErrorWarnings: unknown[][] = warnSpy.mock.calls.filter((call) =>
      call.some(
        (arg) =>
          arg instanceof SyntaxError ||
          (typeof arg === 'string' && arg.includes('SyntaxError')),
      ),
    );
    expect(syntaxErrorWarnings).toEqual([]);
  });
});
