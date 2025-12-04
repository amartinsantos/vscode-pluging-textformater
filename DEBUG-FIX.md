# 🔧 Solución al Error de Depuración

## ❌ Error Original
```
Activating extension 'undefined_publisher.amstextformatter' failed: 
Cannot find module './impl/format'
Require stack:
- /Users/n637614/000-local/github.com/amartinsantos/vscode-pluging-textformater/dist/extension.js
```

## 🔍 Causa del Problema

El problema ocurría porque `jsonc-parser` tiene dependencias internas (como `./impl/format`) que esbuild no estaba incluyendo correctamente en el bundle.

## ✅ Solución Aplicada

### 1. Actualización de `esbuild.js`

Se agregaron dos configuraciones clave para asegurar que los módulos de node_modules se incluyan correctamente:

```javascript
// Ensure node_modules are bundled properly
mainFields: ['module', 'main'],
conditions: ['node'],
```

**¿Qué hacen estas opciones?**
- `mainFields`: Define el orden de prioridad para resolver módulos (primero 'module', luego 'main')
- `conditions`: Especifica que estamos en un entorno Node.js

### 2. Rebuild Completo

Se limpió el directorio `dist/` y se recompiló la extensión para asegurar que el bundle se generara correctamente.

## ✅ Verificación

**Bundle generado exitosamente:**
- ✅ Tamaño: 36KB
- ✅ Contiene código de jsonc-parser
- ✅ Incluye todas las dependencias internas
- ✅ Watch mode activo para cambios en tiempo real

## 🚀 Próximos Pasos

### 1. Reiniciar el Debugger

En VS Code, usa uno de estos métodos:
- **Atajo:** `Cmd+Shift+F5` (Mac) o `Ctrl+Shift+F5` (Windows/Linux)
- **Menú:** Run → Restart Debugging
- **Botón:** Click en el botón de reiniciar en la barra de debugging

### 2. Verificar que la Extensión Carga

En la ventana **Extension Development Host**, abre la consola de desarrollador:
- **Atajo:** `Cmd+Shift+I` (Mac) o `Ctrl+Shift+I` (Windows/Linux)
- **Menú:** Help → Toggle Developer Tools

Deberías ver en la consola:
```
Text Formatter extension is now active!
Registered 11 commands successfully
```

### 3. Probar la Funcionalidad

1. Abre `test-json-path.json` o `example.json`
2. Coloca el cursor en cualquier valor
3. Ejecuta el comando "amsGet JSON Path" mediante:
   - Command Palette: `Cmd+K Cmd+P` y busca "amsGet JSON Path"
   - Click derecho → amsTextFormatter → amsGet JSON Path
   
**Nota:** El atajo `Cmd+Shift+P` puede conflictuar con el Command Palette. Considera cambiarlo en el futuro.

### 4. Agregar Breakpoints

Para depurar, agrega breakpoints en `src/extension.ts`:

**Líneas recomendadas:**
```typescript
// Línea ~198: Parsing del JSON
const root = jsonc.parseTree(text);  // ← Breakpoint aquí

// Línea ~204: Buscar nodo en la posición
const node = jsonc.findNodeAtOffset(root, offset);  // ← Breakpoint aquí

// Línea ~206: Obtener el path
const path = jsonc.getNodePath(node);  // ← Breakpoint aquí

// Línea ~184: Mostrar resultado
if (path) {
    vscode.window.showInformationMessage(`JSON Path: ${path}`);  // ← Breakpoint aquí
}
```

## 🐛 Si el Error Persiste

### Opción 1: Limpiar y Reconstruir
```bash
rm -rf dist node_modules
npm install
npm run compile
```

### Opción 2: Verificar el Bundle
```bash
# Ver si jsonc-parser está incluido
grep -o "parseTree" dist/extension.js | wc -l
# Debería mostrar un número mayor a 0
```

### Opción 3: Verificar Dependencias
```bash
npm list jsonc-parser
# Debería mostrar: jsonc-parser@3.3.1
```

## 📝 Cambios Realizados

### Archivo: `esbuild.js`
```diff
  async function main() {
      const ctx = await esbuild.context({
          entryPoints: ['src/extension.ts'],
          bundle: true,
          format: 'cjs',
          minify: production,
          sourcemap: !production,
          sourcesContent: false,
          platform: 'node',
          outfile: 'dist/extension.js',
          external: ['vscode'],
          logLevel: 'silent',
          plugins: [esbuildProblemMatcherPlugin],
+         // Ensure node_modules are bundled properly
+         mainFields: ['module', 'main'],
+         conditions: ['node'],
      });
```

## ✨ Estado Final

- ✅ Configuración de esbuild actualizada
- ✅ Bundle regenerado con todos los módulos
- ✅ Watch mode activo (TypeScript + esbuild)
- ✅ Extensión lista para depurar

**¡El error debería estar resuelto!** 🎉

Reinicia el debugger y la extensión debería cargar sin problemas.
