import * as vscode from 'vscode';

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
            applyTransformation(transformations.formatObjectStructure))
    ];

    // Add all commands to context subscriptions
    context.subscriptions.push(...commands);
    console.log(`Registered ${commands.length} commands successfully`);
}

export function deactivate() {}
