import * as assert from 'assert';
import { getXmlPathForPosition } from '../extension';

suite('getXmlPath Test Suite', () => {
    test('should return the correct XML path for a simple element', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user>
        <name>John Doe</name>
    </user>
</root>`;
        const offset = xml.indexOf('John Doe');
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, '/root/user/name');
    });

    test('should return the correct XML path for a nested element', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user>
        <address>
            <city>New York</city>
        </address>
    </user>
</root>`;
        const offset = xml.indexOf('New York');
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, '/root/user/address/city');
    });

    test('should return the correct XML path for deeply nested elements', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user>
        <contacts>
            <social>
                <platform>
                    <username>johndoe</username>
                </platform>
            </social>
        </contacts>
    </user>
</root>`;
        const offset = xml.indexOf('johndoe');
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, '/root/user/contacts/social/platform/username');
    });

    test('should handle elements with attributes', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user id="1">
        <name>John</name>
    </user>
</root>`;
        const offset = xml.indexOf('John');
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, '/root/user/name');
    });

    test('should return undefined for invalid position', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user>
        <name>John</name>
    </user>
</root>`;
        const offset = xml.length + 10;
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, undefined);
    });

    test('should return undefined for position outside elements', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user>
        <name>John</name>
    </user>
</root>`;
        const offset = 0; // Before root element
        const path = getXmlPathForPosition(xml, offset);
        assert.strictEqual(path, undefined);
    });

    test('should handle multiple child elements', () => {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<root>
    <hobbies>
        <hobby>reading</hobby>
        <hobby>coding</hobby>
        <hobby>gaming</hobby>
    </hobbies>
</root>`;
        const offset = xml.indexOf('coding');
        const path = getXmlPathForPosition(xml, offset);
        // Should include index for repeated elements
        assert.ok(path?.includes('/root/hobbies/hobby'));
    });
});
