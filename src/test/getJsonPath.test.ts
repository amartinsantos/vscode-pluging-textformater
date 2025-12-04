import * as assert from 'assert';
import { getJsonPathForPosition } from '../../src/extension';

suite('getJsonPath Test Suite', () => {
    test('should return the correct JSON path for a selected element', () => {
        const json = {
            "a": {
                "b": [
                    {
                        "c": "d"
                    }
                ]
            }
        };
        const text = JSON.stringify(json, null, 4);
        const offset = text.indexOf('d');
        const path = getJsonPathForPosition(text, offset);
        assert.strictEqual(path, 'a.b[0].c');
    });

    test('should return the correct JSON path for a nested element', () => {
        const json = {
            "a": {
                "b": [
                    {
                        "c": {
                            "d": "e"
                        }
                    }
                ]
            }
        };
        const text = JSON.stringify(json, null, 4);
        const offset = text.indexOf('e');
        const path = getJsonPathForPosition(text, offset);
        assert.strictEqual(path, 'a.b[0].c.d');
    });

    test('should return the correct JSON path for an array element', () => {
        const json = {
            "a": {
                "b": [
                    "c",
                    "d"
                ]
            }
        };
        const text = JSON.stringify(json, null, 4);
        const offset = text.indexOf('d');
        const path = getJsonPathForPosition(text, offset);
        assert.strictEqual(path, 'a.b[1]');
    });

    test('should return undefined for invalid json', () => {
        const text = '{"a": "b"';
        const offset = text.indexOf('b');
        const path = getJsonPathForPosition(text, offset);
        assert.strictEqual(path, undefined);
    });

    test('should return undefined for an invalid position', () => {
        const json = {
            "a": "b"
        };
        const text = JSON.stringify(json, null, 4);
        const offset = text.length + 1;
        const path = getJsonPathForPosition(text, offset);
        assert.strictEqual(path, undefined);
    });
});
