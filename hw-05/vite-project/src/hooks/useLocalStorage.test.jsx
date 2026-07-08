import { renderHook, act } from '@testing-library/react';
import { describe, test, expect} from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe( 'useLocalStorage', () => {
    test('сохраняет новое значение в localStorage после изменения', () => {
        const { result } = renderHook(() =>
            useLocalStorage('user', 'Маша')
        );

        act(() => {
            result.current[1]('Петр');
        });

        expect(localStorage.getItem('user')).toBe(
            JSON.stringify('Петр')
        );
    });

});