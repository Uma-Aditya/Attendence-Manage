import { describe, test, expect } from 'vitest';
import { escapeHtml } from './sanitize.js';

describe('Sanitization & XSS Prevention Utility', () => {
    test('should escape HTML characters correctly', () => {
        expect(escapeHtml('<script>alert("XSS")</script>'))
            .toBe('&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;');

        expect(escapeHtml('Hello & Welcome'))
            .toBe('Hello &amp; Welcome');

        expect(escapeHtml('John\'s Profile'))
            .toBe('John&#039;s Profile');
    });

    test('should return empty string for null and undefined', () => {
        expect(escapeHtml(null)).toBe('');
        expect(escapeHtml(undefined)).toBe('');
    });

    test('should handle non-string values gracefully', () => {
        expect(escapeHtml(123)).toBe('123');
        expect(escapeHtml(true)).toBe('true');
    });
});

describe('Attendance Percentage Calculation', () => {
    test('should calculate correct attendance percentages', () => {
        const calculatePct = (present, total) => {
            if (total === 0) return 0;
            return (present / total) * 100;
        };

        expect(calculatePct(7, 7)).toBe(100);
        expect(calculatePct(0, 7)).toBe(0);
        expect(calculatePct(5, 7)).toBeCloseTo(71.428, 2);
    });
});
