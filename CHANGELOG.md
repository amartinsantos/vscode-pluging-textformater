# Change Log

All notable changes to the "amsTextFormatter" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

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