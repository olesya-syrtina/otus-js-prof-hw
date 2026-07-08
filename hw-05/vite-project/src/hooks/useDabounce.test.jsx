import { renderHook, act } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
    test('обновляет значение только после задержки', () => {
        vi.useFakeTimers();

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            {
                initialProps: { value: 'A' }
            }
        );

        expect(result.current).toBe('A');

        rerender({ value: 'B' });

        expect(result.current).toBe('A');

        act(() => {
            vi.advanceTimersByTime(300);
        });

        expect(result.current).toBe('B');

        vi.useRealTimers();
    });
});