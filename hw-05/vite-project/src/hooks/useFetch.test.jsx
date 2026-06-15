import { renderHook, waitFor } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { useFetch } from './useFetch';

describe('useFetch - simple', () => {
    test('успешно получает данные', async () => {
        vi.stubGlobal('fetch', vi.fn(() =>
            Promise.resolve({
                json: async () => [{ id: 1, name: 'Ivan' }]
            })
        ));

        const { result } = renderHook(() =>
            useFetch('https://test.com')
        );

        await waitFor(() => {
            expect(result.current.data).toEqual([
                { id: 1, name: 'Ivan' }
            ]);
        });

        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBe(null);

        vi.restoreAllMocks();
    });
});