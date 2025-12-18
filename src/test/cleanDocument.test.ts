import * as assert from 'assert';

suite('cleanDocument Test Suite', () => {
    
    // Helper function to simulate the cleanDocument transformation
    function cleanDocument(text: string): string {
        // Convert Unicode escape sequences (\u####) to their corresponding characters
        let result = text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
            return String.fromCharCode(parseInt(hex, 16));
        });
        
        // Convert escape sequences for newlines and carriage returns
        result = result.replace(/\\r\\n/g, '\r\n'); // CRLF (Windows)
        result = result.replace(/\\n/g, '\n');       // LF (Unix/Mac)
        result = result.replace(/\\r/g, '\r');       // CR (old Mac)
        
        // Convert escaped quotes
        result = result.replace(/\\"/g, '"');
        
        return result;
    }

    test('Should convert basic Unicode escape sequences', () => {
        const input = '\\u003c\\u003e';
        const expected = '<>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert XML declaration with Unicode escapes', () => {
        const input = '\\u003c?xml version\\u003d\\u00271.0\\u0027 encoding\\u003d\\u0027utf-8\\u0027?\\u003e';
        const expected = '<?xml version=\'1.0\' encoding=\'utf-8\'?>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert XML tags with Unicode escapes', () => {
        const input = '\\u003cSaa:DataPDU\\u003e\\u003c/Saa:DataPDU\\u003e';
        const expected = '<Saa:DataPDU></Saa:DataPDU>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert attributes with Unicode escapes', () => {
        const input = 'xmlns:xsi\\u003d\"http://www.w3.org/2001/XMLSchema-instance\"';
        const expected = 'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert newline characters', () => {
        const input = 'line1\\u000aline2';
        const expected = 'line1\nline2';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle mixed content with Unicode escapes and regular text', () => {
        const input = '\\u003cname\\u003eJohn Doe\\u003c/name\\u003e';
        const expected = '<name>John Doe</name>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle multiple Unicode escapes in sequence', () => {
        const input = '\\u003c\\u003d\\u003e\\u0027\\u0022';
        const expected = '<=>\'"';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should not modify text without Unicode escapes', () => {
        const input = '<xml>Normal text without escapes</xml>';
        const expected = '<xml>Normal text without escapes</xml>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle empty string', () => {
        const input = '';
        const expected = '';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert complex XML document with many Unicode escapes', () => {
        const input = '\\u003c?xml version\\u003d\\u00271.0\\u0027?\\u003e\\n\\u003croot\\u003e\\n  \\u003cchild\\u003eValue\\u003c/child\\u003e\\n\\u003c/root\\u003e';
        const expected = '<?xml version=\'1.0\'?>\n<root>\n  <child>Value</child>\n</root>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle lowercase and uppercase hex digits', () => {
        const input = '\\u003C\\u003c\\u003E\\u003e';
        const expected = '<<>>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert special characters like quotes and equals', () => {
        const input = '\\u0027\\u0022\\u003d';
        const expected = '\'"=';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert \\n escape sequence to newline character', () => {
        const input = 'Line 1\\nLine 2\\nLine 3';
        const expected = 'Line 1\nLine 2\nLine 3';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert \\r\\n escape sequence to CRLF', () => {
        const input = 'Line 1\\r\\nLine 2\\r\\nLine 3';
        const expected = 'Line 1\r\nLine 2\r\nLine 3';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert \\r escape sequence to carriage return', () => {
        const input = 'Line 1\\rLine 2\\rLine 3';
        const expected = 'Line 1\rLine 2\rLine 3';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle mixed Unicode escapes and newline escapes', () => {
        const input = '\\u003croot\\u003e\\n  \\u003cchild\\u003eValue\\u003c/child\\u003e\\n\\u003c/root\\u003e';
        const expected = '<root>\n  <child>Value</child>\n</root>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle \\r\\n before converting individual \\n', () => {
        const input = 'Windows\\r\\nUnix\\nMixed\\r\\nAgain';
        const expected = 'Windows\r\nUnix\nMixed\r\nAgain';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should convert escaped quotes (\\" to ")', () => {
        const input = 'Say \\"Hello\\" to the world';
        const expected = 'Say "Hello" to the world';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });

    test('Should handle mixed escaped quotes and Unicode escapes', () => {
        const input = '\\u003ctag attr=\\"value\\"\\u003eContent\\u003c/tag\\u003e';
        const expected = '<tag attr="value">Content</tag>';
        const result = cleanDocument(input);
        assert.strictEqual(result, expected);
    });
});
