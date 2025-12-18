import * as assert from 'assert';

suite('Line Endings Conversion Test Suite', () => {
    
    // Helper functions to simulate the transformations
    function convertToWindowsLineEndings(text: string): string {
        // Convert all line endings to Windows format (CRLF - 0D0A)
        let result = text.replace(/\r\n/g, '\n'); // CRLF -> LF
        result = result.replace(/\r/g, '\n');     // CR -> LF
        result = result.replace(/\n/g, '\r\n');   // LF -> CRLF
        return result;
    }

    function convertToUnixLineEndings(text: string): string {
        // Convert all line endings to Unix format (LF - 0A)
        let result = text.replace(/\r\n/g, '\n'); // CRLF -> LF
        result = result.replace(/\r/g, '\n');     // CR -> LF
        return result;
    }

    // Tests for Windows Line Endings (CRLF)
    suite('Convert to Windows Line Endings (CRLF)', () => {
        
        test('Should convert LF to CRLF', () => {
            const input = 'Line 1\nLine 2\nLine 3';
            const expected = 'Line 1\r\nLine 2\r\nLine 3';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should keep CRLF as CRLF', () => {
            const input = 'Line 1\r\nLine 2\r\nLine 3';
            const expected = 'Line 1\r\nLine 2\r\nLine 3';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should convert CR to CRLF', () => {
            const input = 'Line 1\rLine 2\rLine 3';
            const expected = 'Line 1\r\nLine 2\r\nLine 3';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should convert mixed line endings to CRLF', () => {
            const input = 'Line 1\r\nLine 2\nLine 3\rLine 4';
            const expected = 'Line 1\r\nLine 2\r\nLine 3\r\nLine 4';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle empty string', () => {
            const input = '';
            const expected = '';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle text without line endings', () => {
            const input = 'Single line text';
            const expected = 'Single line text';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle multiple consecutive line breaks', () => {
            const input = 'Line 1\n\n\nLine 2';
            const expected = 'Line 1\r\n\r\n\r\nLine 2';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle line ending at the end of text', () => {
            const input = 'Line 1\nLine 2\n';
            const expected = 'Line 1\r\nLine 2\r\n';
            const result = convertToWindowsLineEndings(input);
            assert.strictEqual(result, expected);
        });
    });

    // Tests for Unix Line Endings (LF)
    suite('Convert to Unix Line Endings (LF)', () => {
        
        test('Should keep LF as LF', () => {
            const input = 'Line 1\nLine 2\nLine 3';
            const expected = 'Line 1\nLine 2\nLine 3';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should convert CRLF to LF', () => {
            const input = 'Line 1\r\nLine 2\r\nLine 3';
            const expected = 'Line 1\nLine 2\nLine 3';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should convert CR to LF', () => {
            const input = 'Line 1\rLine 2\rLine 3';
            const expected = 'Line 1\nLine 2\nLine 3';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should convert mixed line endings to LF', () => {
            const input = 'Line 1\r\nLine 2\nLine 3\rLine 4';
            const expected = 'Line 1\nLine 2\nLine 3\nLine 4';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle empty string', () => {
            const input = '';
            const expected = '';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle text without line endings', () => {
            const input = 'Single line text';
            const expected = 'Single line text';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle multiple consecutive line breaks', () => {
            const input = 'Line 1\r\n\r\n\r\nLine 2';
            const expected = 'Line 1\n\n\nLine 2';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });

        test('Should handle line ending at the end of text', () => {
            const input = 'Line 1\r\nLine 2\r\n';
            const expected = 'Line 1\nLine 2\n';
            const result = convertToUnixLineEndings(input);
            assert.strictEqual(result, expected);
        });
    });

    // Round-trip tests
    suite('Round-trip Conversion Tests', () => {
        
        test('Should maintain content after Windows -> Unix -> Windows', () => {
            const original = 'Line 1\r\nLine 2\r\nLine 3';
            const toUnix = convertToUnixLineEndings(original);
            const backToWindows = convertToWindowsLineEndings(toUnix);
            assert.strictEqual(backToWindows, original);
        });

        test('Should maintain content after Unix -> Windows -> Unix', () => {
            const original = 'Line 1\nLine 2\nLine 3';
            const toWindows = convertToWindowsLineEndings(original);
            const backToUnix = convertToUnixLineEndings(toWindows);
            assert.strictEqual(backToUnix, original);
        });

        test('Should normalize mixed endings through round-trip', () => {
            const mixed = 'Line 1\r\nLine 2\nLine 3\rLine 4';
            const normalized = convertToWindowsLineEndings(mixed);
            const expected = 'Line 1\r\nLine 2\r\nLine 3\r\nLine 4';
            assert.strictEqual(normalized, expected);
        });
    });

    // Edge cases
    suite('Edge Cases', () => {
        
        test('Should handle text with only line breaks', () => {
            const input = '\n\n\n';
            const windowsResult = convertToWindowsLineEndings(input);
            const unixResult = convertToUnixLineEndings(input);
            assert.strictEqual(windowsResult, '\r\n\r\n\r\n');
            assert.strictEqual(unixResult, '\n\n\n');
        });

        test('Should handle very long text with many line breaks', () => {
            const lines = Array(1000).fill('Line').join('\n');
            const windowsResult = convertToWindowsLineEndings(lines);
            const unixResult = convertToUnixLineEndings(lines);
            
            // Count line breaks
            const windowsCount = (windowsResult.match(/\r\n/g) || []).length;
            const unixCount = (unixResult.match(/\n/g) || []).length;
            
            assert.strictEqual(windowsCount, 999); // 1000 lines = 999 line breaks
            assert.strictEqual(unixCount, 999);
        });

        test('Should preserve whitespace around line endings', () => {
            const input = 'Line 1  \n  Line 2\t\n\tLine 3';
            const windowsResult = convertToWindowsLineEndings(input);
            const unixResult = convertToUnixLineEndings(input);
            
            assert.strictEqual(windowsResult, 'Line 1  \r\n  Line 2\t\r\n\tLine 3');
            assert.strictEqual(unixResult, 'Line 1  \n  Line 2\t\n\tLine 3');
        });
    });
});
