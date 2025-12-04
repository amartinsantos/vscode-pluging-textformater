# ⚡ Actualización de Atajo de Teclado - v0.0.2

## 🔄 Cambio Realizado

**Comando:** `amsGet JSON Path`

### Atajo Anterior ❌
- Mac: `Cmd+Shift+P`
- Windows/Linux: `Ctrl+Shift+P`
- **Problema:** Conflicto con el Command Palette de VS Code

### Nuevo Atajo ✅
- Mac: `Cmd+Shift+J`
- Windows/Linux: `Ctrl+Shift+J`
- **Ventaja:** Sin conflictos, más intuitivo (J = JSON)

## 📝 Archivos Actualizados

1. ✅ **`package.json`**
   - Keybinding actualizado en la configuración
   
2. ✅ **`CHANGELOG.md`**
   - Documentación del atajo actualizada
   
3. ✅ **`VSIX-PACKAGE-INFO.md`**
   - Todas las referencias al atajo actualizadas
   - Nota de conflicto eliminada
   
4. ✅ **`DEBUG-GUIDE.md`**
   - Instrucciones actualizadas con el nuevo atajo

5. ✅ **Paquete VSIX Regenerado**
   - Nuevo archivo: `amstextformatter-0.0.2.vsix` (33KB)
   - Incluye el cambio de atajo de teclado
   - Fecha: 4 de diciembre de 2025, 16:00

## 🎯 Uso del Nuevo Atajo

### Para Obtener el JSON Path:

1. Abre un archivo JSON
2. Coloca el cursor en cualquier valor
3. Presiona:
   - **Mac:** `Cmd+Shift+J`
   - **Windows/Linux:** `Ctrl+Shift+J`
4. Verás el path en un mensaje: `JSON Path: parent.child[0]`

## 💡 Mnemotécnico

**J = JSON** → Fácil de recordar para obtener rutas JSON 🧠

## 🔄 ¿Necesitas Reinstalar?

Si ya tenías instalada la versión 0.0.2 anterior:

1. **Desinstala la versión anterior:**
   ```bash
   code --uninstall-extension amartinsantos.amstextformatter
   ```

2. **Instala la nueva versión:**
   ```bash
   code --install-extension amstextformatter-0.0.2.vsix
   ```

3. **Recarga VS Code:**
   - `Cmd+R` (Mac) o `Ctrl+R` (Windows/Linux)
   - O reinicia completamente VS Code

## ✨ Verificación

Para verificar que el nuevo atajo funciona:

1. Abre `test-json-path.json`
2. Coloca el cursor en cualquier valor (ej: `"test value"`)
3. Presiona `Cmd+Shift+J` (Mac) o `Ctrl+Shift+J` (Windows/Linux)
4. Deberías ver: `JSON Path: simpleString`

## 📊 Resumen del Paquete Final

| Aspecto | Valor |
|---------|-------|
| Versión | 0.0.2 |
| Tamaño | 33KB |
| Archivos | 18 |
| Atajo JSON Path | `Cmd+Shift+J` / `Ctrl+Shift+J` |
| Estado | ✅ Listo para usar |

## 🚀 Todos los Atajos Disponibles

| Comando | Mac | Windows/Linux |
|---------|-----|---------------|
| UPPERCASE | `Cmd+Shift+U` | `Ctrl+Shift+U` |
| lowercase | `Cmd+Shift+L` | `Ctrl+Shift+L` |
| Title Case | `Cmd+Shift+T` | `Ctrl+Shift+T` |
| camelCase | `Cmd+Shift+C` | `Ctrl+Shift+C` |
| snake_case | `Cmd+Shift+S` | `Ctrl+Shift+S` |
| kebab-case | `Cmd+Shift+K` | `Ctrl+Shift+K` |
| Remove Extra Spaces | `Cmd+Shift+R` | `Ctrl+Shift+R` |
| Trim Lines | `Cmd+Shift+M` | `Ctrl+Shift+M` |
| Reverse Text | `Cmd+Shift+V` | `Ctrl+Shift+V` |
| Format Object Structure | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| **Get JSON Path** | **`Cmd+Shift+J`** ⭐ | **`Ctrl+Shift+J`** ⭐ |

---

**¡Cambio completado exitosamente!** 🎉

El nuevo atajo es más intuitivo y no tiene conflictos con VS Code.
