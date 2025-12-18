# Change Log

All notable changes to the "amsTextFormatter" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.0.4] - 2025-12-18

### Added
- **Clean XML Feature**: New command to convert Unicode escape sequences and newline characters
  - Command: `amsClean XML (Unicode to ASCII)`
  - Keyboard shortcut: `Cmd+Shift+W` (Mac) / `Ctrl+Shift+W` (Windows/Linux)
  - Converts Unicode escapes like `\u003c` to `<`, `\u003d` to `=`, `\u0027` to `'`, etc.
  - Converts escape sequences: `\n` → LF, `\r\n` → CRLF, `\r` → CR
  - Works with both uppercase and lowercase hexadecimal digits
  - Useful for cleaning XML/JSON files with escaped characters
  - Available in context menu under amsTextFormatter submenu
  - Includes 18 comprehensive unit tests
  - Supports both selected text and entire document

- **Line Endings Conversion Features**: New commands to convert between Windows and Unix line endings
  - **Convert to Windows Line Endings (CRLF)**: `Cmd+Shift+Alt+W` (Mac) / `Ctrl+Shift+Alt+W` (Windows/Linux)
    - Converts all line endings to Windows format (CRLF - 0D0A)
    - LF (0A) → CRLF (0D0A)
    - CR (0D) → CRLF (0D0A)
    - CRLF (0D0A) → CRLF (0D0A)
  - **Convert to Unix Line Endings (LF)**: `Cmd+Shift+Alt+U` (Mac) / `Ctrl+Shift+Alt+U` (Windows/Linux)
    - Converts all line endings to Unix format (LF - 0A)
    - CRLF (0D0A) → LF (0A)
    - CR (0D) → LF (0A)
    - LF (0A) → LF (0A)
  - Handles all line ending types and mixed line endings
  - Perfect for cross-platform development
  - Includes 27 comprehensive unit tests
  - Available in context menu under new "lineendings" group

## [0.0.3] - 2025-12-04

### Added
- **XML Path Feature**: New command to get the XPath of the selected element in XML documents
  - Command: `amsGet XML Path`
  - Keyboard shortcut: `Cmd+Shift+X` (Mac) / `Ctrl+Shift+X` (Windows/Linux)
  - Supports nested elements, attributes, and complex XML structures
  - Uses `fast-xml-parser` for robust XML parsing
  - Displays path in XPath notation (e.g., `/root/user/name`)
  - Handles multiple sibling elements with same tag name (e.g., `/hobby[2]`)
  - Available in context menu under amsTextFormatter submenu
  - Includes 7 comprehensive unit tests
  - Test file included: `test-xml-path.xml`

### Dependencies
- Added `fast-xml-parser@^5.3.2` for XML parsing functionality

## [0.0.2] - 2025-12-04

### Added
- **JSON Path Feature**: New command to get the JSON path of the selected element in JSON documents
  - Command: `amsGet JSON Path`
  - Keyboard shortcut: `Cmd+Shift+J` (Mac) / `Ctrl+Shift+J` (Windows/Linux)
  - Supports nested objects, arrays, and complex JSON structures
  - Uses `jsonc-parser` for robust JSON/JSONC parsing
  - Displays path in dot notation (e.g., `address.city`) and bracket notation for arrays (e.g., `items[0]`)
  - Available in context menu under amsTextFormatter submenu

### Changed
- Updated keyboard shortcut for JSON Path from `Cmd+Shift+P` to `Cmd+Shift+J` to avoid conflict with Command Palette

### Fixed
- Improved esbuild configuration to properly bundle external dependencies
- Added `mainFields` and `conditions` to ensure proper module resolution

### Dependencies
- Added `jsonc-parser@^3.3.1` for JSON parsing functionality
- Added `fast-xml-parser@^4.5.0` for XML parsing functionality

## [0.0.1] - 2025-12-03

### Added
- Initial release with text transformation features
- Transform to UPPERCASE
- Transform to lowercase
- Transform to Title Case
- Transform to camelCase
- Transform to snake_case
- Transform to kebab-case
- Remove Extra Spaces
- Trim Lines
- Reverse Text
- Format Object Structure
- Context menu integration
- Keyboard shortcuts for all commands