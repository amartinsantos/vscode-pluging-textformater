# 📦 Paquete VSIX v0.0.2 - amsTextFormatter

## ✅ Generación Completada

**Archivo generado:** `amstextformatter-0.0.2.vsix`
- **Tamaño:** 31KB
- **Fecha:** 4 de diciembre de 2025
- **Archivos incluidos:** 17 archivos
- **Bundle optimizado:** 14KB (minificado)

## 🆕 Novedades en v0.0.2

### Nueva Funcionalidad: JSON Path
- ✨ Comando para obtener la ruta de elementos seleccionados en documentos JSON
- 🎯 Soporta objetos anidados, arrays y estructuras complejas
- 📋 Formato de salida: `parent.child[0].value`
- ⌨️ Atajo de teclado: `Cmd+Shift+J` (Mac) / `Ctrl+Shift+J` (Windows/Linux)
- 📚 Usa `jsonc-parser` para parsing robusto (soporta comentarios en JSON)

### Mejoras Técnicas
- 🔧 Configuración de esbuild mejorada para mejor bundling
- 📦 Dependencia añadida: `jsonc-parser@^3.3.1`
- 🐛 Corrección en resolución de módulos

## 📥 Instalación

### Opción 1: Instalación desde Archivo (Recomendada)

**En VS Code:**
1. Abre VS Code
2. Ve a la vista de Extensiones (`Cmd+Shift+X` o `Ctrl+Shift+X`)
3. Click en el menú "..." en la parte superior
4. Selecciona "Install from VSIX..."
5. Navega y selecciona `amstextformatter-0.0.2.vsix`
6. Click "Install"
7. Recarga VS Code si es necesario

**Por línea de comandos:**
```bash
code --install-extension amstextformatter-0.0.2.vsix
```

### Opción 2: Instalación Manual

1. Copia el archivo `amstextformatter-0.0.2.vsix` a tu directorio de extensiones:
   - **macOS/Linux:** `~/.vscode/extensions/`
   - **Windows:** `%USERPROFILE%\.vscode\extensions\`
2. Descomprime el archivo (renombrar a .zip si es necesario)
3. Recarga VS Code

## 🎯 Uso de la Nueva Funcionalidad JSON Path

### Método 1: Command Palette
1. Abre un archivo JSON (ej: `example.json`, `test-json-path.json`)
2. Coloca el cursor en cualquier valor del JSON
3. Abre Command Palette (`Cmd+K Cmd+P`)
4. Busca "amsGet JSON Path"
5. Presiona Enter
6. Verás un mensaje con el path: `JSON Path: parent.child[0]`

### Método 2: Menú Contextual
1. Abre un archivo JSON
2. Coloca el cursor en cualquier valor
3. Click derecho
4. Selecciona "amsTextFormatter" → "amsGet JSON Path"

### Método 3: Atajo de Teclado
1. Abre un archivo JSON
2. Coloca el cursor en cualquier valor
3. Presiona `Cmd+Shift+J` (Mac) o `Ctrl+Shift+J` (Windows/Linux)

## 📝 Ejemplos de Uso

Con este JSON:
```json
{
  "user": {
    "name": "John",
    "age": 30,
    "hobbies": ["reading", "coding"],
    "address": {
      "city": "New York"
    }
  }
}
```

Resultados según la posición del cursor:
- Cursor en `"John"` → `user.name`
- Cursor en `30` → `user.age`
- Cursor en `"reading"` → `user.hobbies[0]`
- Cursor en `"coding"` → `user.hobbies[1]`
- Cursor en `"New York"` → `user.address.city`

## 🔧 Todas las Funcionalidades Disponibles

### Transformaciones de Texto
1. **UPPERCASE** - `Cmd+Shift+U`
2. **lowercase** - `Cmd+Shift+L`
3. **Title Case** - `Cmd+Shift+T`
4. **camelCase** - `Cmd+Shift+C`
5. **snake_case** - `Cmd+Shift+S`
6. **kebab-case** - `Cmd+Shift+K`
7. **Remove Extra Spaces** - `Cmd+Shift+R`
8. **Trim Lines** - `Cmd+Shift+M`
9. **Reverse Text** - `Cmd+Shift+V`
10. **Format Object Structure** - `Cmd+Shift+O`
11. **Get JSON Path** - `Cmd+Shift+J` ⭐ NUEVO

## 🗑️ Desinstalación de Versiones Antiguas

Si tenías instalada la versión 0.0.1:
1. Ve a la vista de Extensiones
2. Busca "amsTextFormatter"
3. Click en el icono de engranaje
4. Selecciona "Uninstall"
5. Instala la nueva versión 0.0.2

## 📊 Comparación de Versiones

| Característica | v0.0.1 | v0.0.2 |
|----------------|--------|--------|
| Transformaciones de texto | ✅ | ✅ |
| JSON Path | ❌ | ✅ |
| JSONC Support | ❌ | ✅ |
| Bundle optimizado | 22KB | 31KB |
| Dependencias | 0 | 1 |

## 🐛 Warnings Durante la Generación

Durante la generación del paquete se mostraron estos warnings (ignorados):
- ⚠️ **Repository field missing**: No afecta la funcionalidad
- ⚠️ **'*' activation**: Necesario para funcionamiento correcto
- ⚠️ **LICENSE not found**: Para uso interno/desarrollo

Estos warnings son normales para extensiones en desarrollo y no afectan su funcionamiento.

## 📋 Archivos Incluidos en el Paquete

- `dist/extension.js` - Bundle principal (14KB minificado)
- `package.json` - Manifiesto de la extensión
- `CHANGELOG.md` - Registro de cambios
- `README.md` - Documentación
- `logo.png` - Icono de la extensión
- Y otros archivos de configuración

## 🚀 Próximos Pasos Recomendados

1. **Instalar y probar** la extensión con el archivo `test-json-path.json`
2. **Probar el nuevo atajo** `Cmd+Shift+J` para obtener JSON paths
3. **Agregar campo repository** en package.json si planeas publicar
4. **Agregar LICENSE** si planeas distribuir públicamente
5. **Publicar en Marketplace** cuando esté listo

## 📚 Documentación Adicional

- `DEBUG-GUIDE.md` - Guía de depuración
- `DEBUG-FIX.md` - Solución de problemas comunes
- `test-json-path.json` - Archivo de prueba
- `CHANGELOG.md` - Historial de cambios completo

---

**¡Disfruta de tu extensión mejorada!** 🎉

Para reportar problemas o sugerencias, crea un issue en el repositorio.
