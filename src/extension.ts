import * as vscode from 'vscode';
import * as jsonc from 'jsonc-parser';
import { XMLParser } from 'fast-xml-parser';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    console.log('Text Formatter extension is now active!');
    console.log('Text Formatter extension is now active!');

    // Helper function to get selected text or entire document
    function getTextToFormat(editor: vscode.TextEditor): { text: string; range: vscode.Range } {
        const selection = editor.selection;
        
        if (selection.isEmpty) {
            // No selection - use entire document
            const document = editor.document;
            const firstLine = document.lineAt(0);
            const lastLine = document.lineAt(document.lineCount - 1);
            const range = new vscode.Range(firstLine.range.start, lastLine.range.end);
            return { text: document.getText(range), range };
        } else {
            // Use selected text
            const range = new vscode.Range(selection.start, selection.end);
            return { text: editor.document.getText(range), range };
        }
    }

    // Helper function to apply text transformation
    function applyTransformation(transformFn: (text: string) => string) {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active text editor found');
            return;
        }

        const { text, range } = getTextToFormat(editor);
        const transformedText = transformFn(text);

        editor.edit(editBuilder => {
            editBuilder.replace(range, transformedText);
        });
    }

    // Text transformation functions
    const transformations = {
        upperCase: (text: string) => text.toUpperCase(),
        
        lowerCase: (text: string) => text.toLowerCase(),
        
        titleCase: (text: string) => 
            text.replace(/\w\S*/g, (txt) => 
                txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
            ),
        
        camelCase: (text: string) => 
            text.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => 
                index === 0 ? word.toLowerCase() : word.toUpperCase()
            ).replace(/\s+/g, ''),
        
        snakeCase: (text: string) => 
            text.trim()
                .replace(/\W+/g, ' ')
                .split(/ |\B(?=[A-Z])/)
                .map(word => word.toLowerCase())
                .join('_'),
        
        kebabCase: (text: string) => 
            text.trim()
                .replace(/\W+/g, ' ')
                .split(/ |\B(?=[A-Z])/)
                .map(word => word.toLowerCase())
                .join('-'),
        
        removeExtraSpaces: (text: string) => 
            text.replace(/\s+/g, ' ').trim(),
        
        trimLines: (text: string) => 
            text.split('\n').map(line => line.trim()).join('\n'),
        
        reverseText: (text: string) => 
            text.split('').reverse().join(''),
        
        formatObjectStructure: (text: string) => {
            const indentSize = 4;
            let result = '';
            let indentLevel = 0;
            
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                
                if (char === '{') {
                    result += '{\n';
                    indentLevel++;
                    result += ' '.repeat(indentLevel * indentSize);
                } else if (char === '}') {
                    // Remover espacios al final de la línea anterior
                    result = result.trimEnd();
                    result += '\n';
                    indentLevel--;
                    result += ' '.repeat(indentLevel * indentSize) + '}';
                } else if (char === ',') {
                    result += ',\n';
                    result += ' '.repeat(indentLevel * indentSize);
                } else if (char === ' ' && (text[i-1] === ',' || text[i-1] === '{')) {
                    // Ignorar espacios después de comas y llaves de apertura
                    continue;
                } else {
                    result += char;
                }
            }
            
            // Limpiar líneas vacías múltiples
            result = result.replace(/\n\s*\n/g, '\n');
            
            return result;
        },
        
        cleanDocument: (text: string) => {
            // Convert Unicode escape sequences (\u####) to their corresponding characters
            let result = text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
                return String.fromCharCode(parseInt(hex, 16));
            });
            
            // Convert escape sequences for newlines and carriage returns
            result = result.replace(/\\r\\n/g, '\r\n'); // CRLF (Windows)
            result = result.replace(/\\n/g, '\n');       // LF (Unix/Mac)
            result = result.replace(/\\r/g, '\r');       // CR (old Mac)
            
            // Convert escaped quotes
            result = result.replace(/\\"/g, '"');        // \" -> "
            
            return result;
        },
        
        convertToWindowsLineEndings: (text: string) => {
            // Convert all line endings to Windows format (CRLF - 0D0A)
            // 1. First normalize all to LF to avoid double conversion
            let result = text.replace(/\r\n/g, '\n'); // CRLF -> LF
            result = result.replace(/\r/g, '\n');     // CR -> LF
            // 2. Then convert all LF to CRLF
            result = result.replace(/\n/g, '\r\n');   // LF -> CRLF
            return result;
        },
        
        convertToUnixLineEndings: (text: string) => {
            // Convert all line endings to Unix format (LF - 0A)
            // 1. First convert CRLF to LF
            let result = text.replace(/\r\n/g, '\n'); // CRLF -> LF
            // 2. Then convert remaining CR to LF
            result = result.replace(/\r/g, '\n');     // CR -> LF
            return result;
        },
        
        amsToMdTable: (text: string) => {
            const lines = text.trim().split(/\r?\n/).filter(line => line.trim() !== '');
            
            if (lines.length === 0) {
                return text;
            }
            
            // Process each line: split by tab and trim spaces
            const rows = lines.map(line => 
                line.split('\t').map(cell => cell.trim())
            );
            
            if (rows.length === 0) {
                return text;
            }
            
            // Get the number of columns from the first row (header)
            const columnCount = rows[0].length;
            
            // Build the header row
            const headerRow = '| ' + rows[0].join(' | ') + ' |';
            
            // Build the separator row
            const separatorRow = '|' + '-|'.repeat(columnCount);
            
            // Build the body rows
            const bodyRows = rows.slice(1).map(row => {
                // Ensure all rows have the same number of columns
                const paddedRow = [...row];
                while (paddedRow.length < columnCount) {
                    paddedRow.push('');
                }
                return '| ' + paddedRow.slice(0, columnCount).join(' | ') + ' |';
            });
            
            // Combine all parts
            return [headerRow, separatorRow, ...bodyRows].join('\n');
        },
        
        toMarkdownCode: (text: string) => {
            // Wrap text in markdown code block
            return '```\n' + text + '\n```';
        }
    };

    // Register all commands
    const commands = [
        vscode.commands.registerCommand('textFormatter.upperCase', () => 
            applyTransformation(transformations.upperCase)),
        
        vscode.commands.registerCommand('textFormatter.lowerCase', () => 
            applyTransformation(transformations.lowerCase)),
        
        vscode.commands.registerCommand('textFormatter.titleCase', () => 
            applyTransformation(transformations.titleCase)),
        
        vscode.commands.registerCommand('textFormatter.camelCase', () => 
            applyTransformation(transformations.camelCase)),
        
        vscode.commands.registerCommand('textFormatter.snakeCase', () => 
            applyTransformation(transformations.snakeCase)),
        
        vscode.commands.registerCommand('textFormatter.kebabCase', () => 
            applyTransformation(transformations.kebabCase)),
        
        vscode.commands.registerCommand('textFormatter.removeExtraSpaces', () => 
            applyTransformation(transformations.removeExtraSpaces)),
        
        vscode.commands.registerCommand('textFormatter.trimLines', () => 
            applyTransformation(transformations.trimLines)),
        
        vscode.commands.registerCommand('textFormatter.reverseText', () => 
            applyTransformation(transformations.reverseText)),
        
        vscode.commands.registerCommand('textFormatter.formatObjectStructure', () =>
            applyTransformation(transformations.formatObjectStructure)),
        
        vscode.commands.registerCommand('textFormatter.cleanDocument', () =>
            applyTransformation(transformations.cleanDocument)),
        
        vscode.commands.registerCommand('textFormatter.convertToWindowsLineEndings', () =>
            applyTransformation(transformations.convertToWindowsLineEndings)),
        
        vscode.commands.registerCommand('textFormatter.convertToUnixLineEndings', () =>
            applyTransformation(transformations.convertToUnixLineEndings)),
        
        vscode.commands.registerCommand('textFormatter.amsToMdTable', () =>
            applyTransformation(transformations.amsToMdTable)),
        
        vscode.commands.registerCommand('textFormatter.toMarkdownCode', () =>
            applyTransformation(transformations.toMarkdownCode)),

        vscode.commands.registerCommand('textFormatter.getJsonPath', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active text editor found');
                return;
            }

            const selection = editor.selection;
            const document = editor.document;
            const text = document.getText();
            const offset = document.offsetAt(selection.start);

            const path = getJsonPathForPosition(text, offset);
            if (path) {
                vscode.window.showInformationMessage(`JSON Path: ${path}`);
            } else {
                vscode.window.showInformationMessage('Could not determine JSON path');
            }
        }),
        
        vscode.commands.registerCommand('textFormatter.getXmlPath', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active text editor found');
                return;
            }

            const selection = editor.selection;
            const document = editor.document;
            const text = document.getText();
            const offset = document.offsetAt(selection.start);

            const path = getXmlPathForPosition(text, offset);
            if (path) {
                vscode.window.showInformationMessage(`XML Path: ${path}`);
            } else {
                vscode.window.showInformationMessage('Could not determine XML path');
            }
        }),
        
        vscode.commands.registerCommand('textformatter.generateFilesFromDelimiter', async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found');
                return;
            }

            const selection = editor.selection;
            const delimiter = editor.document.getText(selection);

            if (!delimiter) {
                vscode.window.showErrorMessage('Please select text to use as delimiter');
                return;
            }

            const fullText = editor.document.getText();
            const filePath = editor.document.uri.fsPath;
            const dirPath = path.dirname(filePath);

            // Split the text using the delimiter
            const parts = fullText.split(delimiter);

            // Check if file starts with delimiter
            const startsWithDelimiter = parts[0].trim() === '';
            const validParts = startsWithDelimiter ? parts.slice(1) : parts;

            if (validParts.length <= 1) {
                vscode.window.showWarningMessage('No splits found with the selected delimiter');
                return;
            }

            try {
                // Create files for each part
                for (let i = 0; i < validParts.length; i++) {
                    let partContent = validParts[i];
                    
                    // Add delimiter at the beginning of all files if original started with delimiter
                    // Otherwise, skip delimiter for the first file only
                    if (startsWithDelimiter || i > 0) {
                        partContent = delimiter + partContent;
                    }
                    
                    // Remove last line if it's empty (only whitespace or nothing)
                    const lines = partContent.split(/\r?\n/);
                    if (lines.length > 0 && lines[lines.length - 1].trim() === '') {
                        lines.pop();
                        // Preserve original line endings
                        const hasCarriageReturn = partContent.includes('\r\n');
                        partContent = lines.join(hasCarriageReturn ? '\r\n' : '\n');
                    }
                    
                    // Generate filename with minimum 6 characters, padded with zeros
                    const fileNumber = (i + 1).toString().padStart(6, '0');
                    const newFilePath = path.join(dirPath, `${fileNumber}.txt`);
                    fs.writeFileSync(newFilePath, partContent, 'utf8');
                }

                vscode.window.showInformationMessage(
                    `Generated ${validParts.length} files in ${dirPath}`
                );
            } catch (error) {
                vscode.window.showErrorMessage(
                    `Error generating files: ${error instanceof Error ? error.message : 'Unknown error'}`
                );
            }
        })
    ];

    // Add all commands to context subscriptions
    context.subscriptions.push(...commands);
    console.log(`Registered ${commands.length} commands successfully`);
}

export function getJsonPathForPosition(text: string, offset: number): string | undefined {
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

export function getXmlPathForPosition(text: string, offset: number): string | undefined {
    try {
        // Find the line and column for the offset
        const lines = text.substring(0, offset).split('\n');
        const line = lines.length;
        const column = lines[lines.length - 1].length;

        // Parse XML to build a tree structure
        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: '@',
            preserveOrder: true,
            parseTagValue: false,
            trimValues: false,
            processEntities: false
        });

        // Find the element at the cursor position by analyzing the text
        const textBeforeCursor = text.substring(0, offset);
        const textAfterCursor = text.substring(offset);

        // Find the closest opening tag before cursor
        const openTagMatches = [...textBeforeCursor.matchAll(/<(\w+)[^>]*>/g)];
        const closeTagMatches = [...textBeforeCursor.matchAll(/<\/(\w+)>/g)];

        // Build a stack of open tags
        const tagStack: string[] = [];
        const allMatches: Array<{type: 'open' | 'close', tag: string, index: number}> = [];

        openTagMatches.forEach(match => {
            if (match.index !== undefined) {
                allMatches.push({type: 'open', tag: match[1], index: match.index});
            }
        });

        closeTagMatches.forEach(match => {
            if (match.index !== undefined) {
                allMatches.push({type: 'close', tag: match[1], index: match.index});
            }
        });

        // Sort by position
        allMatches.sort((a, b) => a.index - b.index);

        // Process matches to build tag stack
        for (const match of allMatches) {
            if (match.type === 'open') {
                tagStack.push(match.tag);
            } else if (match.type === 'close') {
                // Remove the last matching open tag
                for (let i = tagStack.length - 1; i >= 0; i--) {
                    if (tagStack[i] === match.tag) {
                        tagStack.splice(i, 1);
                        break;
                    }
                }
            }
        }

        if (tagStack.length === 0) {
            return undefined;
        }

        // Build XPath from tag stack
        let xpath = '';
        for (const tag of tagStack) {
            xpath += '/' + tag;
        }

        // Count siblings with same tag name to add index
        const currentTag = tagStack[tagStack.length - 1];
        const parentPath = tagStack.slice(0, -1).join('/');
        
        // Simple sibling counting (can be improved for accuracy)
        const parentText = textBeforeCursor;
        const siblingRegex = new RegExp(`<${currentTag}[^>]*>`, 'g');
        const siblings = [...parentText.matchAll(siblingRegex)];
        
        // Find unclosed siblings before cursor
        let siblingCount = 0;
        const closeRegex = new RegExp(`</${currentTag}>`, 'g');
        const closes = [...parentText.matchAll(closeRegex)];
        
        if (siblings.length > 1 && siblings.length !== closes.length + 1) {
            siblingCount = siblings.length - closes.length - 1;
        }

        // Add index if there are multiple siblings
        if (siblingCount > 0) {
            xpath += `[${siblingCount + 1}]`;
        }

        return xpath || undefined;
    } catch (error) {
        console.error('Error parsing XML:', error);
        return undefined;
    }
}

export function deactivate() {}
