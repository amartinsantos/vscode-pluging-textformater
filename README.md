# amsTextFormatter

**Powerful text transformation and path extraction tool for VS Code**

Transform text, format structures, and extract JSON/XML paths instantly with intuitive keyboard shortcuts.

**Version:** 0.0.4  
**Publisher:** amartinsantos  
**Category:** Formatters

---

## 🚀 Features at a Glance

### 📝 Text Transformations (10)
Transform selected text or entire documents with a single keystroke.

### 🧹 Text Cleaning (1)
Convert Unicode escape sequences to readable characters.

### � Line Endings Conversion (2)
Convert between Windows (CRLF) and Unix (LF) line endings.

### �🗺️ Path Extraction (2)
Get JSON paths and XML XPaths from cursor position instantly.

---

## 📋 All Commands & Shortcuts

| # | Command | Shortcut (Mac) | Shortcut (Win/Linux) |
|---|---------|----------------|----------------------|
| 1 | **UPPERCASE** | `Cmd+Shift+U` | `Ctrl+Shift+U` |
| 2 | **lowercase** | `Cmd+Shift+L` | `Ctrl+Shift+L` |
| 3 | **Title Case** | `Cmd+Shift+T` | `Ctrl+Shift+T` |
| 4 | **camelCase** | `Cmd+Shift+C` | `Ctrl+Shift+C` |
| 5 | **snake_case** | `Cmd+Shift+S` | `Ctrl+Shift+S` |
| 6 | **kebab-case** | `Cmd+Shift+K` | `Ctrl+Shift+K` |
| 7 | **Remove Extra Spaces** | `Cmd+Shift+R` | `Ctrl+Shift+R` |
| 8 | **Trim Lines** | `Cmd+Shift+M` | `Ctrl+Shift+M` |
| 9 | **Reverse Text** | `Cmd+Shift+V` | `Ctrl+Shift+V` |
| 10 | **Format Object Structure** | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| 11 | **Clean XML** 🧹 | `Cmd+Shift+W` | `Ctrl+Shift+W` |
| 12 | **Convert to Windows Line Endings** 🔄 | `Cmd+Shift+Alt+W` | `Ctrl+Shift+Alt+W` |
| 13 | **Convert to Unix Line Endings** 🔄 | `Cmd+Shift+Alt+U` | `Ctrl+Shift+Alt+U` |
| 14 | **Get JSON Path** 🔥 | `Cmd+Shift+J` | `Ctrl+Shift+J` |
| 15 | **Get XML Path** 🔥 | `Cmd+Shift+X` | `Ctrl+Shift+X` |

---

## ✨ Feature Details

### 🔤 Text Transformations

#### 1. UPPERCASE
Converts all text to uppercase letters.
```
hello world → HELLO WORLD
```

#### 2. lowercase
Converts all text to lowercase letters.
```
HELLO WORLD → hello world
```

#### 3. Title Case
Capitalizes the first letter of each word.
```
hello world → Hello World
```

#### 4. camelCase
Converts text to camelCase format.
```
hello world → helloWorld
```

#### 5. snake_case
Converts text to snake_case format.
```
hello world → hello_world
```

#### 6. kebab-case
Converts text to kebab-case format.
```
hello world → hello-world
```

#### 7. Remove Extra Spaces
Removes redundant spaces from text.
```
hello    world → hello world
```

#### 8. Trim Lines
Removes leading and trailing spaces from each line.
```
  hello world   → hello world
```

#### 9. Reverse Text
Reverses the order of characters.
```
hello → olleh
```

#### 10. Format Object Structure
Formats object notation with proper indentation.
```
{name:John,age:30} → 
{
    name: John,
    age: 30
}
```

### 🗺️ Path Extraction Features

#### 11. Get JSON Path 🔥 NEW in v0.0.2
Get the JSON path of any selected element in JSON/JSONC files.

**Usage:**
1. Open a JSON file
2. Place cursor on any value
3. Press `Cmd+Shift+J` (Mac) or `Ctrl+Shift+J` (Win/Linux)
4. See the path in a notification

**Example:**
```json
{
  "user": {
    "name": "John",
    "address": {
      "city": "New York"
    }
  }
}
```
Cursor on `"New York"` → Shows: `user.address.city`

**Features:**
- ✅ Supports nested objects
- ✅ Supports arrays with indices
- ✅ Supports JSONC (JSON with comments)
- ✅ Dot notation for objects: `parent.child`
- ✅ Bracket notation for arrays: `items[0]`

#### 12. Get XML Path 🔥 NEW in v0.0.3
Get the XPath of any selected element in XML files.

**Usage:**
1. Open an XML file
2. Place cursor on any element
3. Press `Cmd+Shift+X` (Mac) or `Ctrl+Shift+X` (Win/Linux)
4. See the XPath in a notification

**Example:**
```xml
<root>
  <user>
    <name>John Doe</name>
    <address>
      <city>New York</city>
    </address>
  </user>
</root>
```
Cursor on `New York` → Shows: `/root/user/address/city`

**Features:**
- ✅ Supports deeply nested elements
- ✅ Handles elements with attributes
- ✅ Supports multiple siblings with indices: `/hobby[2]`
- ✅ Standard XPath notation
- ✅ Works with any XML structure

---

### 🧹 Text Cleaning

#### 11. Clean XML (Unicode to ASCII)
Converts Unicode escape sequences (`\u####`) to their corresponding ASCII/Unicode characters.

**How to use:**
1. Open a file with Unicode escapes (e.g., XML with `\u003c`)
2. Select text with escapes (or place cursor for entire document)
3. Press `Cmd+Shift+W` (Mac) or `Ctrl+Shift+W` (Win/Linux)
4. All `\u####` codes are converted to readable characters

**Example:**
```xml
Before:
\u003c?xml version\u003d\u00271.0\u0027?\u003e
\u003croot\u003e
  \u003cname\u003eJohn\u003c/name\u003e
\u003c/root\u003e

After:
<?xml version='1.0'?>
<root>
  <name>John</name>
</root>
```

**Common Conversions:**
- `\u003c` → `<` (less than)
- `\u003e` → `>` (greater than)
- `\u003d` → `=` (equals)
- `\u0027` → `'` (single quote)
- `\u0022` → `"` (double quote)
- `\u000a` → `\n` (newline)
- `\n` → newline (LF)
- `\r\n` → CRLF (Windows)
- `\r` → carriage return (CR)

**Features:**
- ✅ Converts all standard Unicode escapes (`\u####`)
- ✅ Converts escape sequences for newlines (`\n`, `\r\n`, `\r`)
- ✅ Supports both uppercase and lowercase hex (`\u003C` or `\u003c`)
- ✅ Works with selected text or entire document
- ✅ Preserves all other text unchanged
- ✅ Perfect for cleaning escaped XML/JSON files

---

### 🔄 Line Endings Conversion

#### 12. Convert to Windows Line Endings (CRLF)
Converts all line endings to Windows format (Carriage Return + Line Feed).

**How to use:**
1. Open any file with mixed or Unix line endings
2. Select text (or place cursor for entire document)
3. Press `Cmd+Shift+Alt+W` (Mac) or `Ctrl+Shift+Alt+W` (Win/Linux)
4. All line endings are converted to CRLF (0D0A)

**Conversions:**
- `LF` (0A) → `CRLF` (0D0A)
- `CR` (0D) → `CRLF` (0D0A)
- `CRLF` (0D0A) → `CRLF` (0D0A) (unchanged)

**Example:**
```
Before (Unix):
Line 1\n
Line 2\n
Line 3

After (Windows):
Line 1\r\n
Line 2\r\n
Line 3
```

**Use cases:**
- ✅ Prepare files for Windows environments
- ✅ Normalize line endings from multiple sources
- ✅ Fix files with mixed line endings
- ✅ Compatible with Windows text editors and tools

#### 13. Convert to Unix Line Endings (LF)
Converts all line endings to Unix/Linux/Mac format (Line Feed only).

**How to use:**
1. Open any file with mixed or Windows line endings
2. Select text (or place cursor for entire document)
3. Press `Cmd+Shift+Alt+U` (Mac) or `Ctrl+Shift+Alt+U` (Win/Linux)
4. All line endings are converted to LF (0A)

**Conversions:**
- `CRLF` (0D0A) → `LF` (0A)
- `CR` (0D) → `LF` (0A)
- `LF` (0A) → `LF` (0A) (unchanged)

**Example:**
```
Before (Windows):
Line 1\r\n
Line 2\r\n
Line 3

After (Unix):
Line 1\n
Line 2\n
Line 3
```

**Use cases:**
- ✅ Prepare files for Unix/Linux environments
- ✅ Fix files with Windows line endings
- ✅ Normalize line endings for version control
- ✅ Compatible with Unix tools and scripts

**Features:**
- ✅ Handles all line ending types (LF, CRLF, CR)
- ✅ Normalizes mixed line endings in one go
- ✅ Works with selected text or entire document
- ✅ Preserves text content and whitespace
- ✅ Perfect for cross-platform development

---

## 🎯 How to Use

### Method 1: Keyboard Shortcuts (Fastest)
1. Select text (or place cursor for entire document)
2. Press the corresponding shortcut
3. Done! Text is transformed instantly

### Method 2: Command Palette
1. Select text
2. Press `Cmd+K Cmd+P` (Mac) or `Ctrl+K Ctrl+P` (Win/Linux)
3. Type "ams" to filter commands
4. Select the desired transformation

### Method 3: Context Menu
1. Select text
2. Right-click
3. Choose "amsTextFormatter"
4. Select the desired transformation

---

## 💡 Tips & Tricks

### Mnemonic Shortcuts
Easy to remember shortcuts based on function:
- **U**ppercase → `Cmd+Shift+U`
- **L**owercase → `Cmd+Shift+L`
- **T**itle Case → `Cmd+Shift+T`
- **C**amelCase → `Cmd+Shift+C`
- **S**nake_case → `Cmd+Shift+S`
- **K**ebab-case → `Cmd+Shift+K`
- **W**ash/Clean XML → `Cmd+Shift+W`
- **W**indows Line Endings → `Cmd+Shift+Alt+W`
- **U**nix Line Endings → `Cmd+Shift+Alt+U`
- **J**SON Path → `Cmd+Shift+J`
- **X**ML Path → `Cmd+Shift+X`

### Whole Document
Leave the cursor without selecting text to apply transformations to the entire document.

### JSON/XML Path Usage
Perfect for:
- API development (extracting paths from responses)
- Configuration files
- Data exploration
- Documentation
- Debugging complex structures

---

## 📦 Installation

### From VSIX File
1. Download `amstextformatter-0.0.3.vsix`
2. Open VS Code
3. Go to Extensions view (`Cmd+Shift+X` / `Ctrl+Shift+X`)
4. Click "..." menu → "Install from VSIX..."
5. Select the downloaded file
6. Reload VS Code

### From Command Line
```bash
code --install-extension amstextformatter-0.0.3.vsix
```

---

## 🔧 Requirements

- **VS Code:** Version 1.104.0 or higher
- **Operating System:** Windows, macOS, or Linux

---

## 📚 Dependencies

This extension uses the following libraries:
- `jsonc-parser` (v3.3.1) - For JSON/JSONC parsing
- `fast-xml-parser` (v5.3.2) - For XML parsing

---

## 🧪 Tested With

- ✅ JSON files
- ✅ JSONC files (JSON with comments)
- ✅ XML files
- ✅ Plain text files
- ✅ Markdown files
- ✅ Source code files (JS, TS, Python, etc.)

---

## 📝 Examples

### Text Transformations
```
Original: "hello WORLD from TypeScript"

UPPERCASE:     HELLO WORLD FROM TYPESCRIPT
lowercase:     hello world from typescript
Title Case:    Hello World From Typescript
camelCase:     helloWorldFromTypescript
snake_case:    hello_world_from_typescript
kebab-case:    hello-world-from-typescript
```

### JSON Path
```json
{
  "company": {
    "employees": [
      {
        "name": "John",
        "role": "Developer"
      }
    ]
  }
}
```
- Cursor on `"John"` → `company.employees[0].name`
- Cursor on `"Developer"` → `company.employees[0].role`

### XML Path
```xml
<catalog>
  <book id="1">
    <title>Programming</title>
    <author>
      <name>John Doe</name>
    </author>
  </book>
</catalog>
```
- Cursor on `Programming` → `/catalog/book/title`
- Cursor on `John Doe` → `/catalog/book/author/name`

---

## 🐛 Known Issues

None at the moment. Please report any issues you encounter!

---

## 🗓️ Release Notes

### 0.0.4 (December 18, 2025) - Latest
- ✨ **NEW:** Clean XML feature - Convert Unicode escapes and newlines with `Cmd+Shift+W`
- ✅ Converts `\u####` to ASCII characters
- ✅ Converts `\n`, `\r\n`, `\r` to actual newlines
- ✅ Added 18 comprehensive unit tests
- ✨ **NEW:** Line Endings Conversion - Convert between Windows and Unix formats
- 🔄 Convert to Windows (CRLF) with `Cmd+Shift+Alt+W`
- 🔄 Convert to Unix (LF) with `Cmd+Shift+Alt+U`
- ✅ Added 27 unit tests for line endings
- 🧹 Perfect for cleaning escaped files and cross-platform development
- 📚 Updated documentation with new features

### 0.0.3 (December 4, 2025)
- ✨ **NEW:** XML Path feature - Get XPath with `Cmd+Shift+X`
- ✅ Added 7 unit tests for XML Path
- 📦 Added `fast-xml-parser` dependency
- 📚 Comprehensive documentation for XML Path

### 0.0.2 (December 4, 2025)
- ✨ **NEW:** JSON Path feature - Get JSON paths with `Cmd+Shift+J`
- 🔄 Changed shortcut from `Cmd+Shift+P` to `Cmd+Shift+J` (avoid conflict)
- ✅ Added 5 unit tests for JSON Path
- 📦 Added `jsonc-parser` dependency
- 🔧 Improved esbuild configuration

### 0.0.1 (December 3, 2025)
- 🎉 Initial release
- ✨ 10 text transformation commands
- ⌨️ Keyboard shortcuts for all commands
- 🖱️ Context menu integration

---

## 🤝 Contributing

Found a bug or have a feature request? Please open an issue on the repository!

---

## 📄 License

(To be defined)

---

## 🙏 Acknowledgments

Built with ❤️ using:
- [VS Code Extension API](https://code.visualstudio.com/api)
- [jsonc-parser](https://github.com/microsoft/node-jsonc-parser)
- [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser)

---

## 📞 Support

For issues, feature requests, or questions, please visit the project repository.

---

**Enjoy transforming your text with amsTextFormatter!** ✨

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
