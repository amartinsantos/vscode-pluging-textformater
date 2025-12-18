import * as assert from 'assert';
import * as jsonc from 'jsonc-parser';

suite('getJsonPath Test Suite', () => {
    // Helper function to simulate the getJsonPathForPosition function
    function getJsonPathForPosition(text: string, offset: number): string | undefined {
        const root = jsonc.parseTree(text);
        
        if (!root) {
            return undefined;
        }

        const node = jsonc.findNodeAtOffset(root, offset);
        if (node) {
            const path = jsonc.getNodePath(node);
            let jsonPath = '';
            if (path.length > 0) {
                jsonPath = path[0].toString();
                for (let i = 1; i < path.length; i++) {
                    const segment = path[i];
                    if (typeof segment === 'number') {
                        jsonPath += `[${segment}]`;
                    } else {
                        jsonPath += `.${segment}`;
                    }
                }
            }
            
            return jsonPath;
        }
        return undefined;
    }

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
